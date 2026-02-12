import { InlineKeyboard } from "grammy";

import type { ContextWithSession } from "@/types/session";

import { MODELS } from "@/config/models";
import { ACTIONS_TYPE } from "@/config/actions";

const showModelSettings = async (ctx: ContextWithSession) => {
	const keyboard = new InlineKeyboard();

	MODELS.filter((model) => model.name !== ctx.session.model).forEach(
		(model) => {
			keyboard.text(model.name, `set_model:${model.name}`).row();
		},
	);

	keyboard.text("◀️ Назад", ACTIONS_TYPE.OPEN_SETTINGS);

	await ctx.editMessageText("🤖 Выберите модель для генерации:", {
		reply_markup: keyboard,
	});
};

export default showModelSettings;
