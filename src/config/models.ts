import { IModel } from "@/types/types";

export const MODELS: IModel[] = [
	{
		name: "novaAnimeXL_v15",
		params: {
			prefix_prompt:
				"masterpiece, best quality, amazing quality, 4k, high resolution, ultra-detailed, absurdres, ",
			postfix_prompt: ", depth of field, volumetric lighting",
			negative_prompt:
				"photorealistic, realistic, 3d, multiple views, multiple angle, split view, grid view, two shot, outside border, framed, border, letterboxed, pillarboxed, 2koma, cartoon, text, crayon, graphite, deformed, mutated, ugly, disfigured, long body, lowres, bad anatomy, bad hands, missing fingers, extra fingers, extra digits, fewer digits, cropped, (worst quality, bad quality:1.2), sketch, jpeg artifacts, signature, watermark, username, (censored, bar_censor, mosaic_censor:1.2), conjoined",
			steps: 20,
			cfg_scale: 5,
			clip_skip: 2,
			width: 768,
			height: 1344,
			sampler_name: "Euler a",
			hr_upscaler: "4x-AnimeSharp",
			hr_scale: 1.8,
			hr_second_pass_steps: 14,
			denoising_strength: 0.35,
		},
	},
	{
		name: "waiIllustriousSDXL_v16",
		params: {
			prefix_prompt: "",
			postfix_prompt: "",
			negative_prompt: "bad quality,worst quality,worst detail,sketch,censor,",
			steps: 30,
			cfg_scale: 7,
			clip_skip: 2,
			width: 1024,
			height: 1360,
			sampler_name: "Euler a",
			hr_upscaler: "4x-AnimeSharp",
			hr_scale: 1.5,
			hr_second_pass_steps: 20,
			denoising_strength: 0.35,
		},
	},
	{
		name: "realvisxlV5",
		params: {
			prefix_prompt: "",
			postfix_prompt: "",
			negative_prompt:
				"(octane render, render, drawing, anime, bad photo, bad photography:1.3), (worst quality, low quality, blurry:1.2), (bad teeth, deformed teeth, deformed lips), (bad anatomy, bad proportions:1.1), (deformed iris, deformed pupils), (deformed eyes, bad eyes), (deformed face, ugly face, bad face), (deformed hands, bad hands, fused fingers), morbid, mutilated, mutation, disfigured",
			steps: 5,
			cfg_scale: 1.5,
			clip_skip: 1,
			width: 896,
			height: 1152,
			sampler_name: "DPM++ SDE",
			hr_upscaler: "4x_NMKD-Superscale-SP_178000_G",
			hr_scale: 1.5,
			hr_second_pass_steps: 3,
			denoising_strength: 0.5,
		},
	},
	{
		name: "novaRealityXL_v9",
		params: {
			prefix_prompt: "",
			postfix_prompt: "",
			negative_prompt: "",
			steps: 30,
			cfg_scale: 4.5,
			clip_skip: 2,
			width: 768,
			height: 1344,
			sampler_name: "Euler a",
			hr_upscaler: "Latent",
			hr_scale: 1.8,
			hr_second_pass_steps: 50,
			denoising_strength: 0.4,
		},
	},
	{
		name: "deliberate_v6 (SFW)",
		params: {
			// Префикс и постфикс для позитивного промпта
			prefix_prompt: "",
			postfix_prompt: "",
			// Стандартный негативный промпт для избегания артефактов
			negative_prompt: "",
			// Основные параметры генерации
			steps: 22, // среднее количество шагов, хорошо сбалансировано между скоростью и качеством
			cfg_scale: 5, // среднее значение CFG, обычно даёт хорошее следование запросу
			sampler_name: "Euler a", // универсально хороший семплер для SD
			// Размеры изображения (если модель поддерживает)
			width: 512,
			height: 512,
			// Параметры повышения разрешения (если используешь Highres fix / apскейл)
			hr_upscaler: "Latent",
			hr_scale: 1.8,
			hr_second_pass_steps: 20,
			denoising_strength: 0.7,
		},
	},
];
