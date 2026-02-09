import { CallbackQueryContext } from "grammy";
import { selectServiceTypeKeyboard } from "../keyboadrs/selectServiceTypeKeyboard.js";
import { MyContext } from "../types/MyContext.js";

export const startCallbackHandler = async (
    ctx: CallbackQueryContext<MyContext>,
) => {
    await ctx.answerCallbackQuery();

    ctx.session.step = "waiting_service";

    await ctx.callbackQuery.message?.editText(
        "🎯 Выберите тип услуги из списка:",
        {
            reply_markup: selectServiceTypeKeyboard,
        },
    );
};
