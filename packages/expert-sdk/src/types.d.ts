export interface ExpertContext {
    timestamp: number;
}
export interface ExpertSignal<T = unknown> {
    expert: string;
    type: string;
    confidence: number;
    payload: T;
    timestamp: number;
}
export interface Expert {
    readonly id: string;
    readonly name: string;
    evaluate(context: ExpertContext): ExpertSignal | null;
}
