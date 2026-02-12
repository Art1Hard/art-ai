import { InlineKeyboard } from "grammy";
import { ACTIONS_TYPE } from "@/config/actions";
import { ContextWithSession } from "@/types/session";

const showMenu = async (ctx: ContextWithSession) => {
	const keyboard = new InlineKeyboard()
		.text("🎨 Генерировать", ACTIONS_TYPE.OPEN_GENERATE_INFO)
		.row()
		.text("⚙ Текущие настройки", ACTIONS_TYPE.OPEN_SETTINGS);

	const replyText = `👋 Привет!\n
Я генерирую картинки через Stable Diffusion.
Выбери действие ниже 👇`;

	if (!ctx.callbackQuery) {
		await ctx.reply(replyText, { reply_markup: keyboard });
		return;
	}

	await ctx.editMessageText(replyText, { reply_markup: keyboard });
};

export default showMenu;
