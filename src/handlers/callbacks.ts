import { Bot } from "grammy";
import { ContextWithSession } from "@/types/session";
import { navigate } from "@/utils/navigation";
import { ACTIONS } from "@/config/actions";

export const registerCallbacks = (bot: Bot<ContextWithSession>) => {
	bot.callbackQuery("enter_seed", async (ctx) => {
		ctx.session.seed.isEntering = true;

		await ctx.answerCallbackQuery(); // чтобы убрать “крутилку”
		await ctx.editMessageText(
			"Введите seed (любое число), который вы хотите использовать:",
		);
	});

	bot.callbackQuery("clear_seed", async (ctx) => {
		ctx.session.seed.value = -1;
		navigate(ctx, "settings");
	});

	bot.callbackQuery(/.*/, async (ctx) => {
		if (!ctx.callbackQuery.data) return;

		const action = ctx.callbackQuery.data;

		if (action.startsWith("set_model:")) {
			const model = ctx.callbackQuery.data.split(":")[1];
			ctx.session.model = model;
			await ctx.answerCallbackQuery({ text: `Модель установлена: ${model}` });
			await navigate(ctx, "settings");
		} else if (action === "toggle_upscale") {
			ctx.session.upscale = !ctx.session.upscale;
			await navigate(ctx, "settings");
		}

		if (ACTIONS[action]) {
			await ACTIONS[action](ctx);
		}
	});
};
