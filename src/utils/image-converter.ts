import fs from "fs/promises";

export const convertBase64ToPng = async (imgBase64: string, id: number) => {
	const buffer = Buffer.from(imgBase64, "base64");
	const filePath = `generated/temp_${id}.png`;
	await fs.writeFile(filePath, buffer);
	return filePath;
};
