import { CallbackQueryContext } from "grammy";
import { MyContext } from "../types/MyContext.js";
import { getConfig } from "../lib/getConfig.js";
import { restartBotKeyboard } from "../keyboadrs/restartBotKeyboard.js";
const config = getConfig();

const basePrice: number = config.basePrice;

function getResultWithPromo(sum: number) {
    const promoCode = `PROMO${Date.now().toString().slice(-4)}`;

    return `
🎉 <b>Расчет стоимости готов!</b>

💰 <b>Примерная стоимость:</b> <code>${sum.toLocaleString("ru-RU")} руб.</code>

🎁 <b>Специальное предложение:</b>
Используйте промокод <code>${promoCode}</code> при первом заказе и получите скидку 10%!

📞 <b>Для уточнения деталей:</b>
Свяжитесь с @gestoff и назовите код расчета: <code>#${Date.now().toString().slice(-6)}</code>

⏱️ <b>Промокод действителен:</b> 3 дня

Спасибо за обращение! 😊
    `.trim();
}

export const selectUrgencyCallbackHandler = async (
    ctx: CallbackQueryContext<MyContext>,
) => {
    ctx.answerCallbackQuery();
    try {
        if (!ctx.session.selectedService?.price)
            throw new Error("Selected service fields are invalid or undefined");
        ctx.session.urgency = ctx.callbackQuery.data === "urgency-yes";

        const sum =
            basePrice +
            ctx.session.selectedService.price *
                (ctx.session.volume || 1) *
                (ctx.session.urgency
                    ? config.urgencyMultiplier.high
                    : config.urgencyMultiplier.low);

        await ctx.callbackQuery.message?.editText(getResultWithPromo(sum), {
            parse_mode: "HTML",
        });
    } catch (error) {
        console.error("Error in selectService handler: ", error);
        await ctx.callbackQuery.message?.editText(
            "⚠ Произошла ошибка. Попробуйте еще раз",
            {
                reply_markup: restartBotKeyboard,
            },
        );
    }
};
