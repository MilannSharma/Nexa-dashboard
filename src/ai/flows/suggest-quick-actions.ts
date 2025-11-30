'use server';

/**
 * @fileOverview Suggests relevant quick actions based on user input.
 *
 * - suggestQuickActions - A function that suggests quick actions.
 * - SuggestQuickActionsInput - The input type for the suggestQuickActions function.
 * - SuggestQuickActionsOutput - The output type for the suggestQuickActions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestQuickActionsInputSchema = z.object({
  userInput: z.string().describe('The user input from the chat.'),
  availableActions: z.array(z.string()).describe('The list of available quick actions.'),
});
export type SuggestQuickActionsInput = z.infer<typeof SuggestQuickActionsInputSchema>;

const SuggestQuickActionsOutputSchema = z.object({
  suggestedActions: z
    .array(z.string())
    .describe('The list of suggested quick actions based on the user input.'),
});
export type SuggestQuickActionsOutput = z.infer<typeof SuggestQuickActionsOutputSchema>;

export async function suggestQuickActions(input: SuggestQuickActionsInput): Promise<SuggestQuickActionsOutput> {
  return suggestQuickActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestQuickActionsPrompt',
  input: {schema: SuggestQuickActionsInputSchema},
  output: {schema: SuggestQuickActionsOutputSchema},
  prompt: `Based on the user input: "{{userInput}}", and the available quick actions: "{{availableActions}}", suggest the most relevant quick actions that the user might want to use. Only return actions that are in the availableActions list.

  Consider the context of the user input and what the user is trying to achieve.  Return the suggested actions as a list of strings.
  `,
});

const suggestQuickActionsFlow = ai.defineFlow(
  {
    name: 'suggestQuickActionsFlow',
    inputSchema: SuggestQuickActionsInputSchema,
    outputSchema: SuggestQuickActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
