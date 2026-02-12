import type { IModel, ISDResponse } from "@/types/types";

import { sdClient } from "./client";

export const getGenerationBody = (
	{ name, params }: IModel,
	prompt: string,
	settings: { isUpscale: boolean; seed: number },
) => {
	return {
		prompt: params.prefix_prompt + prompt + params.postfix_prompt,
		negative_prompt: params.negative_prompt,
		clip_skip: params.clip_skip || 1,
		steps: params.steps,
		width: params.width,
		height: params.height,
		sampler_name: params.sampler_name,
		cfg_scale: params.cfg_scale,
		seed: settings.seed,
		override_settings: { sd_model_checkpoint: name },
		enable_hr: settings.isUpscale,
		hr_additional_modules: [],
		hr_upscaler: params.hr_upscaler ?? "Latent",
		hr_scale: params.hr_scale,
		hr_second_pass_steps: params.hr_second_pass_steps ?? 20,
		denoising_strength: params.denoising_strength ?? 0.75,
	};
};

export const fetchGenerationData = async (
	body: {},
	settings: {
		onProgress?: (progress: number) => Promise<void>;
		intervalFetchProgress?: number;
	},
) => {
	// Старт генерации
	const generatePromise = sdClient.post<ISDResponse>("/txt2img", body, {
		headers: { "Content-Type": "application/json" },
	});

	const progressInterval = setInterval(async () => {
		try {
			const { data } = await sdClient.get("/progress");
			const progress = Math.floor(data.progress * 100);

			if (settings.onProgress && progress > 0 && progress < 100) {
				await settings.onProgress(progress);
			}
		} catch {}
	}, settings.intervalFetchProgress || 1000);

	const { data } = await generatePromise; // ждём окончания генерации
	clearInterval(progressInterval); // останавливаем прогресс
	return data;
};
