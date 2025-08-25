'use server';

import { generateAnimeRecommendation } from "@/ai/flows/generate-anime-recommendation";

export async function getRecommendations(animeTitle: string) {
  try {
    const result = await generateAnimeRecommendation({ animeTitle });
    return { recommendations: result.recommendations };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate recommendations. Please try again later.' };
  }
}
