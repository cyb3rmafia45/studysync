'use server';

/**
 * @fileOverview Smart Seat Finder AI agent.
 *
 * - findSmartSeat - A function that finds an optimal seat based on user preferences.
 * - SmartSeatFinderInput - The input type for the findSmartSeat function.
 * - SmartSeatFinderOutput - The return type for the findSmartSeat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSeatFinderInputSchema = z.object({
  preferences: z
    .string()
    .describe(
      'The user preferences for the seat, such as quiet area, near a power outlet, etc.'
    ),
  realTimeConditions: z
    .string()
    .describe('The real-time library conditions, such as crowd levels.'),
});
export type SmartSeatFinderInput = z.infer<typeof SmartSeatFinderInputSchema>;

const SmartSeatFinderOutputSchema = z.object({
  seatNumber: z.string().describe('The optimal seat number that meets the user preferences.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the seat recommendation.'),
});
export type SmartSeatFinderOutput = z.infer<typeof SmartSeatFinderOutputSchema>;

export async function findSmartSeat(
  input: SmartSeatFinderInput
): Promise<SmartSeatFinderOutput> {
  return findSmartSeatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartSeatFinderPrompt',
  input: {schema: SmartSeatFinderInputSchema},
  output: {schema: SmartSeatFinderOutputSchema},
  prompt: `You are an AI assistant designed to help students find the best available seat in the library based on their preferences and the current library conditions.

  Analyze the student's preferences and the real-time library conditions to recommend the most suitable seat.

  Student Preferences: {{{preferences}}}
  Real-time Library Conditions: {{{realTimeConditions}}}

  Consider the following factors when making your recommendation:
  - Noise level
  - Proximity to power outlets
  - Lighting conditions
  - Crowd levels
  - Available resources nearby

  Provide a seat number and a brief explanation of why you are recommending that seat.
  Format your response as:
  Seat Number: [Seat Number]
  Reasoning: [Explanation]`,
});

const findSmartSeatFlow = ai.defineFlow(
  {
    name: 'findSmartSeatFlow',
    inputSchema: SmartSeatFinderInputSchema,
    outputSchema: SmartSeatFinderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
