import { getStreamingLinks, getAnimeInfo } from '@/lib/api';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Suspense } from 'react';

type WatchPageProps = {
  params: { episodeId: string };
  searchParams: { animeId?: string, title?: string };
};

async function VideoPlayer({ episodeId }: { episodeId: string }) {
    const streamInfo = await getStreamingLinks(episodeId);
    
    // Prefer non-M3U8 sources if available, otherwise take the first one
    const streamSource = streamInfo.sources.find(s => !s.isM3U8 && s.quality === 'default') || streamInfo.sources.find(s => s.quality === 'default') || streamInfo.sources[0];

    if (!streamSource) {
        throw new Error("No streaming sources found for this episode.");
    }
    
    if (streamSource.isM3U8) {
        return (
             <div className="w-full bg-black flex items-center justify-center text-center text-muted-foreground p-8">
                <p>This episode uses an M3U8 stream which cannot be played directly in the browser. Please use a compatible video player.</p>
            </div>
        )
    }

    return (
        <iframe
            src={streamSource.url}
            allowFullScreen
            className="w-full h-full"
            title="Anime Stream"
            referrerPolicy="no-referrer"
        ></iframe>
    );
}

async function AnimeTitle({ animeId }: { animeId?: string }) {
  if (!animeId) return null;
  const anime = await getAnimeInfo(animeId);
  return (
    <Button variant="ghost" asChild>
      <Link href={`/anime/${animeId}`} className="flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to {anime.title}
      </Link>
    </Button>
  );
}

export default async function WatchPage({ params, searchParams }: WatchPageProps) {
  const { episodeId } = params;
  const { animeId } = searchParams;
  const episodeNumber = new URLSearchParams(episodeId).get('ep'); // Assuming ep in query

  return (
    <div className="bg-black">
      <div className="container mx-auto px-0 md:px-4 py-4">
        <div className="mb-4 px-4 md:px-0">
          <Suspense fallback={<div className="h-10" />}>
            <AnimeTitle animeId={animeId} />
          </Suspense>
        </div>
        <AspectRatio ratio={16 / 9} className="bg-card">
            <Suspense fallback={<div className="w-full h-full bg-black flex items-center justify-center text-muted-foreground">Loading player...</div>}>
                <VideoPlayer episodeId={episodeId} />
            </Suspense>
        </AspectRatio>
        <div className="p-4">
          <h1 className="text-2xl font-bold text-white font-headline">
             Watching Episode {episodeId.split('-episode-')[1]}
          </h1>
        </div>
      </div>
    </div>
  );
}
