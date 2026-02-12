import type { Context, SessionFlavor } from "grammy";

import type { Screen } from "@/config/screens";

export interface ISessionData {
	model: string;
	upscale: boolean;
	seed: {
		value: number;
		isEntering: boolean;
	};
	screen: Screen;
}

export type ContextWithSession = Context & SessionFlavor<ISessionData>;
