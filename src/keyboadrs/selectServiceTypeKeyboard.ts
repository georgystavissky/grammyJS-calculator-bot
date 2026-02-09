import { InlineKeyboard } from "grammy";
import { IService } from "../types/IService.js";
import { getConfig } from "../lib/getConfig.js";
const config = getConfig();

export const selectServiceTypeKeyboard = new InlineKeyboard();

config.services.forEach((service: IService) => {
    selectServiceTypeKeyboard.text(service.name, `service-${service.id}`);
    selectServiceTypeKeyboard.row();
    // if ((index + 1) % 2 === 0) {
    //     SelectServiceTypeKeyboard.row();
    // }
});
