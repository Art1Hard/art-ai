import type { ISessionData } from "./session";

import { MODELS } from "@/config/models";

export interface ISDResponse {
	images: string[];
	parameters: {
		prompt: string;
		negative_prompt: string;
		width: number;
		height: number;
		steps: number;
		cfg_scale: number;
		seed: number;
		batch_size: number;
		[key: string]: any; // остальные поля динамически
	};
	info: string;
}

export interface ISDQueueItem {
	chatId: number;
	prompt: string;
	messageId: number;
	sessionData: ISessionData;
}

export interface IModel {
	name: string;
	params: {
		prefix_prompt: string;
		postfix_prompt: string;
		negative_prompt: string;
		steps: number;
		cfg_scale: number;
		clip_skip?: number;
		width: number;
		height: number;
		sampler_name: string;
		hr_upscaler: string;
		hr_second_pass_steps: number;
		denoising_strength: number;
		hr_scale: number;
	};
}

export type ModelKey = keyof typeof MODELS;
