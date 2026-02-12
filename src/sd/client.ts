import axios from "axios";

const url = process.env.SD_API_URL;

if (!url) {
	throw new Error("SD_API_URL is not defined in .env");
}

export const sdClient = axios.create({
	baseURL: `${url}/sdapi/v1`,
});
