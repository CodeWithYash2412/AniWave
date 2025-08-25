import type { RecentEpisode, AnimeInfo, SearchResults, StreamInfo, Genre, GenreList } from './types';

const API_BASE_URL = process.env.ANIME_API_URL || 'http://localhost:4000/anime/zoro';

async function fetcher<T>(endpoint: string): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
      throw new Error(`API error: ${response.status} ${response.statusText} - ${errorData.message}`);
    }
    return response.json() as T;
  } catch (error) {
    console.error(`Failed to fetch from ${url}:`, error);
    throw new Error(`Could not connect to the API. Is the local server running?`);
  }
}

export function getRecentEpisodes(): Promise<RecentEpisode[]> {
  return fetcher<RecentEpisode[]>('/recent-episodes');
}

export function searchAnime(query: string): Promise<SearchResults> {
  return fetcher<SearchResults>(`/${encodeURIComponent(query)}`);
}

export function getAnimeInfo(id: string): Promise<AnimeInfo> {
  return fetcher<AnimeInfo>(`/info?id=${id}`);
}

export function getStreamingLinks(episodeId: string): Promise<StreamInfo> {
  return fetcher<StreamInfo>(`/watch?episodeId=${episodeId}`);
}

export function getGenreList(): Promise<GenreList> {
    // The API seems to be at /genre/list, but the base URL already has /zoro
    // so let's try to adapt. The user specified http://localhost:4000/anime/zoro/genre/list
    const url = 'http://localhost:4000/anime/zoro/genre/list';
     try {
        const response = fetch(url, { cache: 'no-store' });
        return response.then(res => res.json());
    } catch (error) {
        console.error(`Failed to fetch from ${url}:`, error);
        throw new Error(`Could not connect to the API. Is the local server running?`);
    }
}
