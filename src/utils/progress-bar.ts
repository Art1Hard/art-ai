export const drawProgressBar = (progress: number) => {
	const total = 20; // длина бара
	const filled = Math.round((progress / 100) * total);
	const empty = total - filled;

	const bar = "█".repeat(filled) + "░".repeat(empty);

	return `🎨 Генерация изображения
	
	[${bar}] ${progress}%
	
	⏳ Пожалуйста, подождите...`;
};
