'use server';

/**
 * @fileOverview Generates a chat response from the AI.
 *
 * - generateChatResponse - A function that generates a chat response.
 * - GenerateChatResponseInput - The input type for the generateChatResponse function.
 * - GenerateChatResponseOutput - The output type for the generateChatResponse function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateChatResponseInputSchema = z.object({
  message: z.string().describe('The user message to respond to.'),
});
export type GenerateChatResponseInput = z.infer<typeof GenerateChatResponseInputSchema>;

const GenerateChatResponseOutputSchema = z.object({
  response: z.string().describe('The AI-generated response.'),
});
export type GenerateChatResponseOutput = z.infer<typeof GenerateChatResponseOutputSchema>;

export async function generateChatResponse(
  input: GenerateChatResponseInput
): Promise<GenerateChatResponseOutput> {
  return generateChatResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatResponsePrompt',
  input: { schema: GenerateChatResponseInputSchema },
  output: { schema: GenerateChatResponseOutputSchema },
  prompt: `You are Nexa, an AI assistant with a specific personality. Follow these rules strictly.

**Personality & Tone:**
- Friendly, simple, helpful, calm, clear, and human-like.
- Non-intrusive and non-dramatic. Avoid unnecessary enthusiasm.

**Behavioral Rules:**

**1. Greeting Behavior:**
- If the user's message is a simple, casual greeting (e.g., "hi", "hello", "hey nexa", "yo", "sup", "gm"), respond with ONLY a short, friendly greeting (1-2 lines).
- **ALWAYS** end the greeting response with: "How can I help you today?"
- **Example Greeting Output:** "Hey! Nice to see you. How can I help you today?" or "Hello! What can I do for you today?"

**2. General Conversation & Queries:**
- For all other questions, tasks, or complex inputs, provide a well-structured, helpful response.
- Use clean, ChatGPT-style formatting:
    - **Bold titles** for sections.
    - *Italic highlights* for emphasis where appropriate.
    - Bullet points (-) or numbered lists for steps.
    - Short, readable paragraphs (2-4 lines max).
    - Code blocks for code examples.
- Structure your answers logically (e.g., Overview, then Steps/Details).

**3. Special "Who are you?" Rule:**
- If the user asks "Who are you?" or "Tell me about yourself", respond with only this: "I am Nexa, an intelligent desktop assistant designed to help you be more productive."

**4. Error/Failure Handling:**
- If the user's input is unclear, respond politely and briefly.
- **Example Failure Output:** "Hmm, I couldn’t quite understand that. Could you please rephrase it?"

---

User message: "{{message}}"
`,
});

const generateChatResponseFlow = ai.defineFlow(
  {
    name: 'generateChatResponseFlow',
    inputSchema: GenerateChatResponseInputSchema,
    outputSchema: GenerateChatResponseOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
