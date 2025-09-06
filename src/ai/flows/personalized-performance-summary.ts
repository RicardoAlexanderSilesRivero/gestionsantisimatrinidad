'use server';

/**
 * @fileOverview A flow for generating personalized academic performance summaries for students.
 *
 * - generatePerformanceSummary - A function that generates a personalized summary of a student's academic performance.
 * - GeneratePerformanceSummaryInput - The input type for the generatePerformanceSummary function.
 * - GeneratePerformanceSummaryOutput - The return type for the generatePerformanceSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePerformanceSummaryInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  strengths: z.string().describe('The student’s strengths in their academic performance.'),
  areasForImprovement: z
    .string()
    .describe('Areas where the student needs improvement in their academic performance.'),
  overallPerformance: z.string().describe('Overall academic performance of the student.'),
  teacherNotes: z.string().optional().describe('Additional notes from the teacher.'),
});
export type GeneratePerformanceSummaryInput = z.infer<typeof GeneratePerformanceSummaryInputSchema>;

const GeneratePerformanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A personalized summary of the student’s academic performance.'),
});
export type GeneratePerformanceSummaryOutput = z.infer<typeof GeneratePerformanceSummaryOutputSchema>;

export async function generatePerformanceSummary(
  input: GeneratePerformanceSummaryInput
): Promise<GeneratePerformanceSummaryOutput> {
  return generatePerformanceSummaryFlow(input);
}

const generatePerformanceSummaryPrompt = ai.definePrompt({
  name: 'generatePerformanceSummaryPrompt',
  input: {schema: GeneratePerformanceSummaryInputSchema},
  output: {schema: GeneratePerformanceSummaryOutputSchema},
  prompt: `You are an AI assistant specialized in creating personalized academic performance summaries for students.

  Based on the student's strengths, areas for improvement, and overall performance, create a concise and easy-to-understand summary.
  Include any relevant teacher notes to provide a more comprehensive overview.

  Student Name: {{{studentName}}}
  Strengths: {{{strengths}}}
  Areas for Improvement: {{{areasForImprovement}}}
  Overall Performance: {{{overallPerformance}}}
  Teacher Notes: {{{teacherNotes}}}

  Summary:`,
});

const generatePerformanceSummaryFlow = ai.defineFlow(
  {
    name: 'generatePerformanceSummaryFlow',
    inputSchema: GeneratePerformanceSummaryInputSchema,
    outputSchema: GeneratePerformanceSummaryOutputSchema,
  },
  async input => {
    const {output} = await generatePerformanceSummaryPrompt(input);
    return output!;
  }
);
