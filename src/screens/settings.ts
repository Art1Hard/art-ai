import { InlineKeyboard } from "grammy";

import type { ContextWithSession } from "@/types/session";

import { ACTIONS_TYPE } from "@/config/actions";

const showSettings = async (ctx: ContextWithSession) => {
	const keyboard = new InlineKeyboard()
		.text("🤖 Сменить модель", ACTIONS_TYPE.CHANGE_MODEL)
		.row()
		.text(
			ctx.session.upscale ? "🖼 Выкл. Hires" : "🖼 Вкл. Hires",
			"toggle_upscale",
		)
		.row()
		.text("✏️ Ввести Seed", "enter_seed");

	if (ctx.session.seed.value !== -1) {
		keyboard.text("🌱 Сбросить Seed", "clear_seed");
	}

	keyboard.row().text("◀️ Назад", ACTIONS_TYPE.OPEN_MENU);

	const text = `
	<b>⚙ Текущие настройки</b>
	
	🤖 <b>Модель:</b> <i>${ctx.session.model}</i>
	🖼 <b>Hires:</b> ${ctx.session.upscale ? "✅" : "❌"}
	🌱 <b>Seed:</b> ${ctx.session.seed.value !== -1 ? `<code>${ctx.session.seed.value}</code>` : "не задан"}
	`;

	if (!ctx.callbackQuery) {
		await ctx.reply(text, {
			parse_mode: "HTML",
			reply_markup: keyboard,
		});
		return;
	}

	try {
		await ctx.editMessageText(text, {
			parse_mode: "HTML",
			reply_markup: keyboard,
		});
	} catch (err: any) {
		// если сообщение не изменилось — просто игнорируем
		if (err.description !== "Bad Request: message is not modified") {
			console.error("Ошибка при обновлении настроек:", err);
		}
	}
};

export default showSettings;
