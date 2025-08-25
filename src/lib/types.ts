export interface Anime {
  id: string;
  title: string;
  image: string;
  url?: string;
  [key: string]: any; 
}

export interface RecentEpisode extends Anime {
  episodeId: string;
  episodeNumber: number;
  episodeUrl?: string;
}

export interface SearchResults {
  currentPage: number;
  hasNextPage: boolean;
  results: Anime[];
}

export interface Episode {
  id: string;
  number: number;
  url: string;
  isFiller?: boolean;
}

export interface AnimeInfo extends Anime {
  description: string;
  episodes: Episode[];
  genres: string[];
  status: string;
  totalEpisodes: number;
  type: string;
}

export interface StreamSource {
  url: string;
  isM3U8: boolean;
  quality: string;
}

export interface StreamInfo {
  headers: {
    Referer: string;
    [key: string]: string;
  };
  sources: StreamSource[];
}

export interface Genre {
  id: string;
  title: string;
  url: string;
}

export type GenreList = Genre[];
