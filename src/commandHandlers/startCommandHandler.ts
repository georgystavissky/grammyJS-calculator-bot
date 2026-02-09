import { MyContext } from "../types/index.js";
import { startingKeyboard } from "../keyboadrs/startingKeyboard.js";

export const welcomeMessage = `<b>👋 Добро пожаловать!</b>
Это бот-калькулятор стоимости услуг, созданный для точного и быстрого расчета вашего проекта.

📋 <b>Как это работает:</b>

1️⃣ Выберите нужную услугу из списка

2️⃣ Укажите параметры и объем работы

3️⃣ Получите примерный расчет

4️⃣ Обсудите детали со специалистом

⏱️ <b>Время расчета:</b> до 30 секунд

💼 <b>Доступные категории услуг:</b>

• 🎨 Дизайн и брендинг
• 📝 Копирайтинг и контент
• 🔍 SEO-оптимизация
• 💻 Разработка и IT
• 📸 Фотография и ретушь
• 📱 SMM и маркетинг

👇 <b>Для начала расчета нажмите кнопку ниже</b>`;

export const startCommandHandler = async (ctx: MyContext) => {
    ctx.session.selectedService = null;
    ctx.session.urgency = false;
    ctx.session.volume = null;
    ctx.session.step = "idle";

    return await ctx.reply(welcomeMessage, {
        reply_markup: startingKeyboard,
        parse_mode: "HTML",
    });
};
