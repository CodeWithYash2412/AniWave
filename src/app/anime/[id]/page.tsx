import { getAnimeInfo } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlayCircle } from 'lucide-react';
import RecommendationEngine from '@/components/recommendation-engine';

type AnimeInfoPageProps = {
  params: { id: string };
};

export default async function AnimeInfoPage({ params }: AnimeInfoPageProps) {
  try {
    const anime = await getAnimeInfo(params.id);

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden shadow-lg shadow-primary/10">
              <Image
                src={anime.image || "https://placehold.co/400x600.png"}
                alt={anime.title}
                fill
                className="object-cover"
                data-ai-hint="anime poster"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground font-headline mb-2">{anime.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {anime.genres.map((genre) => (
                <Badge key={genre} variant="secondary">{genre}</Badge>
              ))}
            </div>
            <p className="text-muted-foreground mb-6">{anime.description}</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 text-center">
              <div>
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="font-semibold">{anime.type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-semibold">{anime.status}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Episodes</p>
                <p className="font-semibold">{anime.totalEpisodes}</p>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4 font-headline">Episodes</h2>
            <ScrollArea className="h-72 w-full rounded-md border border-secondary p-4 bg-card">
              <div className="flex flex-col gap-2">
                {anime.episodes.map((episode) => (
                  <Link href={`/watch/${episode.id}?animeId=${anime.id}`} key={episode.id}>
                    <Button variant="ghost" className="w-full justify-start gap-2 hover:bg-secondary/50">
                      <PlayCircle className="text-primary"/>
                      <span>Episode {episode.number}</span>
                    </Button>
                  </Link>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
        <div className="mt-12">
           <RecommendationEngine animeTitle={anime.title} />
        </div>
      </div>
    );
  } catch (error: any) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-destructive">Failed to load anime details</h1>
        <p className="text-muted-foreground">{error.message}</p>
      </div>
    );
  }
}
