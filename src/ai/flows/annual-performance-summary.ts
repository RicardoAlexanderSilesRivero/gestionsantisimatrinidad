
'use server';

/**
 * @fileOverview Implements an AI flow to generate a personalized annual performance summary
 * for a student based on their grades throughout the year.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const AnnualPerformanceSummaryInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  grades: z
    .string()
    .describe(
      'A JSON string representing the student\'s grades for each trimester. The structure should be: { "1": { "Subject": grade, ... }, "2": { ... }, "3": { ... } }'
    ),
});
export type AnnualPerformanceSummaryInput = z.infer<typeof AnnualPerformanceSummaryInputSchema>;

export const AnnualPerformanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A personalized summary of the student\'s annual performance, written in markdown.'),
});
export type AnnualPerformanceSummaryOutput = z.infer<typeof AnnualPerformanceSummaryOutputSchema>;

export async function annualPerformanceSummary(
  input: AnnualPerformanceSummaryInput
): Promise<AnnualPerformanceSummaryOutput> {
  return annualPerformanceSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'annualPerformanceSummaryPrompt',
  input: { schema: AnnualPerformanceSummaryInputSchema },
  output: { schema: AnnualPerformanceSummaryOutputSchema },
  prompt: `Eres un consejero académico experto y empático. Tu tarea es redactar un informe de rendimiento anual para un estudiante llamado {{{studentName}}}.

  A continuación, te proporciono las calificaciones del estudiante para los tres trimestres en formato JSON:
  {{{grades}}}

  Basado en estos datos, redacta un informe que:
  1.  **Analice la Evolución General:** Comienza con una evaluación del rendimiento general y su evolución a lo largo del año. Calcula el promedio general de cada trimestre y comenta la tendencia (mejora, descenso, estabilidad).
  2.  **Destaque Fortalezas:** Identifica las materias en las que el estudiante ha mostrado un rendimiento consistentemente alto o una mejora significativa. Felicítalo por estos logros específicos. Usa **negrita** para los nombres de las materias y las notas.
  3.  **Identifique Áreas de Mejora:** Señala las materias con las calificaciones más bajas o con una tendencia a la baja. De forma constructiva, sugiere que estas son áreas que requieren mayor atención y esfuerzo. Usa **negrita** para los nombres de las materias y las notas.
  4.  **Ofrezca un Mensaje Final:** Concluye con un mensaje motivador y personalizado. Si el rendimiento general es bueno, anímalo a continuar así. Si hay dificultades, ofrécele apoyo y anímalo a buscar ayuda de sus profesores.

  El tono debe ser formal, alentador y constructivo. El objetivo no es solo informar, sino también motivar al estudiante. La respuesta debe ser un único texto en formato markdown.
  `,
});

const annualPerformanceSummaryFlow = ai.defineFlow(
  {
    name: 'annualPerformanceSummaryFlow',
    inputSchema: AnnualPerformanceSummaryInputSchema,
    outputSchema: AnnualPerformanceSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
