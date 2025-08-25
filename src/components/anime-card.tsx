import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import type { Anime, RecentEpisode } from '@/lib/types';
import { Badge } from './ui/badge';

interface AnimeCardProps {
  anime: Anime | RecentEpisode;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const isRecentEpisode = 'episodeId' in anime;
  const linkHref = isRecentEpisode ? `/anime/${anime.id}` : `/anime/${anime.id}`;

  return (
    <Link href={linkHref} className="group block">
      <Card className="h-full overflow-hidden bg-card border-transparent hover:border-primary transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20">
        <CardContent className="p-0">
          <div className="relative aspect-[2/3] w-full">
            <Image
              src={anime.image || "https://placehold.co/300x450.png"}
              alt={anime.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="anime manga"
            />
             {isRecentEpisode && (
              <Badge className="absolute top-2 right-2" variant="destructive">
                Ep {anime.episodeNumber}
              </Badge>
            )}
          </div>
          <div className="p-3">
            <CardTitle className="text-sm font-bold truncate text-foreground/90 group-hover:text-primary transition-colors">
              {anime.title}
            </CardTitle>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
