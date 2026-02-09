import { InlineKeyboard } from "grammy";

export const selectUrgencyKeyboard = new InlineKeyboard()
    .text("Да", "urgency-yes")
    .text("Нет", "urgency-no");
