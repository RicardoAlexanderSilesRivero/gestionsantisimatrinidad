'use server';

/**
 * @fileOverview Implements an intelligent academic calendar flow that adapts to user roles
 * (student, parent, teacher) and provides relevant events and dates.
 *
 * - intelligentAcademicCalendar - A function that returns a calendar customized to the user's role
 * - IntelligentAcademicCalendarInput - The input type for the intelligentAcademicCalendar function.
 * - IntelligentAcademicCalendarOutput - The return type for the intelligentAcademicCalendar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentAcademicCalendarInputSchema = z.object({
  userRole: z
    .enum(['student', 'parent', 'teacher'])
    .describe('The role of the user: student, parent, or teacher.'),
  events: z
    .string()
    .describe(
      'A list of events in JSON format.  Each event should include name, date, description and audience (student, parent, teacher, or all).' //TODO: is this correct?
    ),
  userPreferences: z
    .string()
    .optional()
    .describe('Optional user preferences in JSON format, such as preferred calendar format.'),
});
export type IntelligentAcademicCalendarInput = z.infer<
  typeof IntelligentAcademicCalendarInputSchema
>;

const IntelligentAcademicCalendarOutputSchema = z.object({
  calendar: z.string().describe('A calendar tailored to the user role.'),
});
export type IntelligentAcademicCalendarOutput = z.infer<
  typeof IntelligentAcademicCalendarOutputSchema
>;

export async function intelligentAcademicCalendar(
  input: IntelligentAcademicCalendarInput
): Promise<IntelligentAcademicCalendarOutput> {
  return intelligentAcademicCalendarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentAcademicCalendarPrompt',
  input: {schema: IntelligentAcademicCalendarInputSchema},
  output: {schema: IntelligentAcademicCalendarOutputSchema},
  prompt: `You are an AI assistant specialized in creating personalized academic calendars.

  Based on the user's role ({{{userRole}}}), create a calendar that includes only relevant events and dates.
  The events are provided in JSON format: {{{events}}}.

  If provided, consider the following user preferences: {{{userPreferences}}}.

  Return the calendar in a clear, readable format, suitable for display in a web application.
  Respond in markdown format.
`,
});

const intelligentAcademicCalendarFlow = ai.defineFlow(
  {
    name: 'intelligentAcademicCalendarFlow',
    inputSchema: IntelligentAcademicCalendarInputSchema,
    outputSchema: IntelligentAcademicCalendarOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
