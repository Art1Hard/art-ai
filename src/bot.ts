import "dotenv/config";

import { Bot, session } from "grammy";

import { registerCommands } from "./handlers/commands";
import { ContextWithSession } from "./types/session";
import { registerCallbacks } from "./handlers/callbacks";
import initial from "./session/user-session";

const token = process.env.BOT_TOKEN;

if (!token) {
	throw new Error("BOT_TOKEN is not defined in .env");
}

const bot = new Bot<ContextWithSession>(token);

bot.use(session({ initial }));

registerCommands(bot);
registerCallbacks(bot);

bot.start();
