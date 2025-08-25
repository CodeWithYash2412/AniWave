import { getRecentEpisodes } from '@/lib/api';
import { AnimeCard } from '@/components/anime-card';
import type { RecentEpisode } from '@/lib/types';

export default async function Home() {
  let recentEpisodes: RecentEpisode[] = [];
  let error = null;

  try {
    recentEpisodes = await getRecentEpisodes();
  } catch (e: any) {
    error = e.message;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-foreground font-headline">Recent Episodes</h1>
      {error && <p className="text-destructive">{error}</p>}
      {recentEpisodes.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {recentEpisodes.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        !error && <p>No recent episodes found.</p>
      )}
    </div>
  );
}
