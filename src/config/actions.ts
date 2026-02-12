import { navigate } from "@/utils/navigation";
import { ContextWithSession } from "@/types/session";

export const ACTIONS_TYPE = {
	OPEN_MENU: "open_menu",
	OPEN_GENERATE_INFO: "open_generate_info",
	OPEN_SETTINGS: "open_settings",
	CHANGE_MODEL: "change_model",
} as const;

export type ActionType = (typeof ACTIONS_TYPE)[keyof typeof ACTIONS_TYPE];

export const ACTIONS: Record<
	string,
	(ctx: ContextWithSession) => Promise<void>
> = {
	[ACTIONS_TYPE.OPEN_MENU]: (ctx) => navigate(ctx, "menu"),
	[ACTIONS_TYPE.OPEN_GENERATE_INFO]: (ctx) => navigate(ctx, "generate_info"),
	[ACTIONS_TYPE.OPEN_SETTINGS]: (ctx) => navigate(ctx, "settings"),
	[ACTIONS_TYPE.CHANGE_MODEL]: (ctx) => navigate(ctx, "models"),
};
