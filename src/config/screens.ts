import showGenerateInfo from "@/screens/generate-info";
import showMenu from "@/screens/menu";
import showModelSettings from "@/screens/model-settings";
import showSettings from "@/screens/settings";

export const SCREENS = {
	menu: showMenu,
	settings: showSettings,
	models: showModelSettings,
	generate_info: showGenerateInfo,
} as const;

export type Screen = keyof typeof SCREENS;
