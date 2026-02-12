import { InlineKeyboard } from "grammy";
import { ACTIONS_TYPE } from "@/config/actions";
import { ContextWithSession } from "@/types/session";

const showGenerateInfo = async (ctx: ContextWithSession) => {
	const keyboard = new InlineKeyboard().text(
		"◀️ Назад",
		ACTIONS_TYPE.OPEN_MENU,
	);

	await ctx.editMessageText(
		"Для генерации изображения укажите команду /generate <текст>",
		{ reply_markup: keyboard },
	);
};

export default showGenerateInfo;
