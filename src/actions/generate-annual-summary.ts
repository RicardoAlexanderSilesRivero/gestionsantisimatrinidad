
'use server';
/**
 * Server action to generate the annual performance summary using a Genkit flow.
 */
import { annualPerformanceSummary, AnnualPerformanceSummaryInput } from '@/ai/flows/annual-performance-summary';

export async function generateAnnualSummary(input: AnnualPerformanceSummaryInput) {
    try {
        const result = await annualPerformanceSummary(input);
        return { success: true, summary: result.summary };
    } catch (error) {
        console.error("Error generating annual summary:", error);
        return { success: false, error: "No se pudo generar el resumen anual." };
    }
}
