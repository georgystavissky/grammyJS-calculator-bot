import "dotenv/config";
import { Bot, GrammyError, HttpError, session } from "grammy";
import { hydrate } from "@grammyjs/hydrate";
import { MyContext, SessionData } from "./types/index.js";
import { startCommandHandler } from "./commandHandlers/startCommandHandler.js";
import {
    selectServiceHandler,
    startCallbackHandler,
    selectUrgencyCallbackHandler,
} from "./callbackQueryHandlers/index.js";
import { volumeInputHandler } from "./messageHandlers/volumeInputHandler.js";

const BOT_KEY = process.env.BOT_KEY;
if (!BOT_KEY) throw new Error("BOT_KEY is not defined.");

const bot = new Bot<MyContext>(BOT_KEY);

bot.use(hydrate());

const initial = (): SessionData => {
    return {
        step: "idle",
        selectedService: null,
        volume: null,
        urgency: null,
    };
};
bot.use(session({ initial }));

async function setBotCommands() {
    try {
        await Promise.race([
            bot.api.setMyCommands([
                {
                    command: "start",
                    description: "Запуск/перезапуск бота",
                },
            ]),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Timeout after 10s")), 10000),
            ),
        ]);

        console.info("Bot commands updated successfully");
    } catch (error) {
        console.error("Bot commands setting error:", error);
    }
}

bot.command("start", startCommandHandler);
bot.callbackQuery("start", startCallbackHandler);
bot.callbackQuery(/service-/, selectServiceHandler);
bot.on("message:text", volumeInputHandler);
bot.callbackQuery(/urgency-/, selectUrgencyCallbackHandler);

bot.callbackQuery("restart", async ctx => {
    await ctx.answerCallbackQuery();
    return await startCommandHandler(ctx);
});
bot.callbackQuery("backToServiceSelect", async ctx => {
    ctx.session.selectedService = null;
    return await startCallbackHandler(ctx);
});

bot.catch(err => {
    const ctx = err.ctx;
    console.error(`Error while handling update ${ctx.update.update_id}:`);
    const e = err.error;

    if (e instanceof GrammyError) {
        console.error("Error in request:", e.description);
    } else if (e instanceof HttpError) {
        console.error("Could not contact Telegram:", e);
    } else {
        console.error("Unknown error:", e);
    }
});

async function startBot() {
    try {
        bot.start();
        console.info("Bot started");
    } catch (error) {
        console.error("Error in startBot:", error);
    }
}

startBot();
setBotCommands();
