import type { ISessionData } from "@/types/session";

import { MODELS } from "@/config/models";

function initial(): ISessionData {
	return {
		model: MODELS[0].name,
		upscale: false,
		screen: "menu",
		seed: { value: -1, isEntering: false },
	};
}

export default initial;
