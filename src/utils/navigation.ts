import type { ContextWithSession } from "@/types/session";
import { type Screen, SCREENS } from "@/config/screens";

export const navigate = async (ctx: ContextWithSession, screen: Screen) => {
	ctx.session.screen = screen;
	return SCREENS[screen](ctx);
};
