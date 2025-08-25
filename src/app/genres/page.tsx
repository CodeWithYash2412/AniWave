import { getGenreList } from '@/lib/api';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { Genre } from '@/lib/types';

export default async function GenresPage() {
  let genres: Genre[] = [];
  let error = null;

  try {
    genres = await getGenreList();
  } catch (e: any) {
    error = e.message;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-foreground font-headline">Genres</h1>
      {error && <p className="text-destructive">{error}</p>}
      {!error && genres.length > 0 ? (
        <div className="flex flex-wrap gap-4">
          {genres.map((genre) => (
            <Link key={genre.id} href={`/search?q=${encodeURIComponent(genre.title)}`}>
              <Badge 
                variant="secondary"
                className="text-lg py-2 px-4 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
              >
                {genre.title}
              </Badge>
            </Link>
          ))}
        </div>
      ) : (
        !error && <p>No genres found.</p>
      )}
    </div>
  );
}
