import { restartBotKeyboard } from "../keyboadrs/restartBotKeyboard.js";
import { selectUrgencyKeyboard } from "../keyboadrs/selectUrgencyKeyboard.js";
import { MyContext } from "../types/MyContext.js";

export const volumeInputHandler = async (ctx: MyContext) => {
    if (ctx.session.step !== "waiting_volume") return;

    try {
        if (!ctx.message || !ctx.message.text || ctx.message.text === "")
            throw new Error("Context problem");
        if (!ctx.session) throw new Error("Session data problem");
        const volume = parseFloat(ctx.message.text);
        if (isNaN(volume)) {
            return await ctx.reply("Пожалуйста, укажите число:");
        }

        if (
            !ctx.session.selectedService?.minVolume ||
            !ctx.session.selectedService?.minVolume
        )
            throw new Error(
                "Selected service volume constraints are invalid or undefined",
            );

        if (
            volume < ctx.session.selectedService.minVolume ||
            volume > ctx.session.selectedService.maxVolume
        ) {
            return await ctx.reply(
                `Пожалуйста, укажите число в пределах диапазона от ${ctx.session.selectedService.minVolume} до ${ctx.session.selectedService.maxVolume}:`,
            );
        }

        ctx.session.volume = volume;
        ctx.session.step = "waiting_urgency";

        await ctx.reply("Нужно срочно?", {
            reply_markup: selectUrgencyKeyboard,
        });
    } catch (error) {
        console.error("Error in volumeInputHandler:", error);
        await ctx.reply("⚠ Произошла ошибка. Попробуйте еще раз.", {
            reply_markup: restartBotKeyboard,
        });
    }
};
