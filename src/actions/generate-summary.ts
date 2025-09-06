"use server";

import { generatePerformanceSummary, GeneratePerformanceSummaryInput } from "@/ai/flows/personalized-performance-summary";

export async function getPerformanceSummary(input: GeneratePerformanceSummaryInput) {
    try {
        const result = await generatePerformanceSummary(input);
        return { success: true, summary: result.summary };
    } catch (error) {
        console.error(error);
        return { success: false, error: "No se pudo generar el resumen." };
    }
}
