import { MyContext } from "../types/MyContext.js";
import { CallbackQueryContext } from "grammy";
import { getConfig } from "../lib/getConfig.js";
import { IService } from "../types/IService.js";
import { restartBotKeyboard } from "../keyboadrs/restartBotKeyboard.js";
import { selectValueKeyboard } from "../keyboadrs/selectValueKeyboard.js";

const services: IService[] = getConfig().services;

export const selectServiceHandler = async (
    ctx: CallbackQueryContext<MyContext>,
) => {
    await ctx.answerCallbackQuery();

    try {
        if (!ctx.callbackQuery.data) {
            throw new Error("Callback data is empty");
        }

        const serviceId = ctx.callbackQuery.data.split("-")[1];
        const selectedService = services.find(
            service => service.id === serviceId,
        );

        if (!selectedService) {
            console.error(`Service not found: ${serviceId}`);
            console.error(
                `Available services: ${services.map(s => s.id).join(", ")}`,
            );

            await ctx.editMessageText(
                "❌ Услуга не найдена. Пожалуйста, выберите услугу из списка.",
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                {
                                    text: "🔄 Вернуться к выбору",
                                    callback_data: "backToServiceSelect",
                                },
                            ],
                        ],
                    },
                },
            );
            return;
        }

        ctx.session.selectedService = selectedService;
        ctx.session.step = "waiting_volume";

        const message =
            `Выбрана услуга: <b>${selectedService.name}</b>\n${selectedService.description}\n\n` +
            `Укажите объём в (${selectedService.measurement}) в диапазоне от ${selectedService.minVolume} до ${selectedService.maxVolume}:\n` +
            `📌 <b>${selectedService.name}</b>\n` +
            `💰 Цена: ${selectedService.price} руб./${selectedService.measurement}`;

        ctx.callbackQuery.message?.editText(message, {
            reply_markup: selectValueKeyboard,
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
