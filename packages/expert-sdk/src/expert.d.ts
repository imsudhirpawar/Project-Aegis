import type { Expert, ExpertContext, ExpertSignal } from "./types";
export declare abstract class BaseExpert implements Expert {
    abstract readonly id: string;
    abstract readonly name: string;
    abstract evaluate(context: ExpertContext): ExpertSignal | null;
}
