// This file uses server-side code.
'use server';

/**
 * @fileOverview Generates anime recommendations based on a given anime title.
 *
 * - generateAnimeRecommendation - A function that generates anime recommendations.
 * - GenerateAnimeRecommendationInput - The input type for the generateAnimeRecommendation function.
 * - GenerateAnimeRecommendationOutput - The return type for the generateAnimeRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAnimeRecommendationInputSchema = z.object({
  animeTitle: z.string().describe('The title of the anime to base recommendations on.'),
});

export type GenerateAnimeRecommendationInput = z.infer<
  typeof GenerateAnimeRecommendationInputSchema
>;

const GenerateAnimeRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of recommended anime titles.'),
});

export type GenerateAnimeRecommendationOutput = z.infer<
  typeof GenerateAnimeRecommendationOutputSchema
>;

export async function generateAnimeRecommendation(
  input: GenerateAnimeRecommendationInput
): Promise<GenerateAnimeRecommendationOutput> {
  return generateAnimeRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAnimeRecommendationPrompt',
  input: {schema: GenerateAnimeRecommendationInputSchema},
  output: {schema: GenerateAnimeRecommendationOutputSchema},
  prompt: `You are an AI anime recommendation engine.  Given the title of an anime, suggest other anime that the user might enjoy.

Anime Title: {{{animeTitle}}}

Here are some recommendations:`,
});

const generateAnimeRecommendationFlow = ai.defineFlow(
  {
    name: 'generateAnimeRecommendationFlow',
    inputSchema: GenerateAnimeRecommendationInputSchema,
    outputSchema: GenerateAnimeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
