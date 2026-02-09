import { Context, SessionFlavor } from "grammy";
import { HydrateFlavor } from "@grammyjs/hydrate";
import { IService } from "./IService.js";

export interface SessionData {
    step: "idle" | "waiting_service" | "waiting_volume" | "waiting_urgency";
    selectedService: IService | null;
    volume: number | null;
    urgency: boolean | null;
}

export type MyContext = HydrateFlavor<Context> & SessionFlavor<SessionData>;
