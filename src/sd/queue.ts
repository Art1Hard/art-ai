import { Bot, InputFile } from "grammy";

import type { ISDQueueItem } from "@/types/types";
import type { ContextWithSession } from "@/types/session";

import { MODELS } from "@/config/models";
import { convertBase64ToPng } from "@/utils/image-converter";
import { drawProgressBar } from "@/utils/progress-bar";

import { fetchGenerationData, getGenerationBody } from "./generators";

export const jobQueue: ISDQueueItem[] = [];
let processing = false;

export async function processQueue(bot: Bot<ContextWithSession>) {
	if (processing || jobQueue.length === 0) return;
	processing = true;

	while (jobQueue.length > 0) {
		const { chatId, prompt, messageId, sessionData } = jobQueue.shift()!;
		try {
			await bot.api.editMessageText(
				chatId,
				messageId,
				"Дождитесь генерации 🔄",
			);

			const currentUserSettings = sessionData;

			const model = MODELS.find((m) => m.name === currentUserSettings.model);

			if (model === undefined) {
				await bot.api.editMessageText(chatId, messageId, "Модель не найдена");
				continue;
			}

			const body = getGenerationBody(model, prompt, {
				isUpscale: currentUserSettings.upscale,
				seed: currentUserSettings.seed.value,
			});

			const data = await fetchGenerationData(body, {
				onProgress: async (progress) => {
					await bot.api.editMessageText(
						chatId,
						messageId,
						drawProgressBar(progress),
					);
				},
			});

			const filePath = await convertBase64ToPng(data.images[0], chatId);

			const imageInfo = JSON.parse(data.info);

			await bot.api.editMessageMedia(chatId, messageId, {
				type: currentUserSettings.upscale ? "document" : "photo",
				media: new InputFile(filePath),
				caption: `Seed: <code>${imageInfo.seed}</code>`,
				parse_mode: "HTML",
			});
			await bot.api.sendMessage(chatId, `✅ Генерация завершена!`);

			// await fs.unlink(filePath);
		} catch (e) {
			console.error(e);
			await bot.api.editMessageText(
				chatId,
				messageId,
				"Ошибка генерации картинки.",
			);
		}
	}

	processing = false;
}
