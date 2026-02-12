import { Bot, InputFile } from "grammy";
import { navigate } from "@/utils/navigation";
import { jobQueue, processQueue } from "@/sd/queue";
import { ContextWithSession } from "@/types/session";

export const registerCommands = (bot: Bot<ContextWithSession>) => {
	bot.command("start", async (ctx) => {
		await ctx.replyWithPhoto(new InputFile("assets/intro.jpg"));
		await navigate(ctx, "menu");
	});

	bot.command("generate", async (ctx) => {
		const message = ctx.message;
		if (!message) return;

		const prompt = message.text.replace("/generate", "").trim();
		if (!prompt)
			return ctx.reply(
				"Для генерации изображения укажите команду /generate <текст>",
			);

		const msgFromBot = await ctx.reply("Ожидайте своей очереди 👨‍👩‍👧‍👦");

		jobQueue.push({
			chatId: ctx.chat.id,
			prompt,
			messageId: msgFromBot.message_id,
			sessionData: { ...ctx.session },
		});

		processQueue(bot);
	});

	bot.on("message:text", async (ctx) => {
		if (ctx.session.seed.isEntering) {
			const seed = parseInt(ctx.message.text, 10);
			if (isNaN(seed)) {
				await ctx.reply("Неверный seed. Пожалуйста, введите число.");
				return;
			}

			ctx.session.seed.value = seed; // сохраняем seed
			ctx.session.seed.isEntering = false; // снимаем флаг
			// await ctx.reply(`Seed установлен: ${seed}`);
			await navigate(ctx, "settings"); // обновляем меню
		}
	});
};
