import { searchAnime } from '@/lib/api';
import { AnimeCard } from '@/components/anime-card';
import { Suspense } from 'react';

type SearchPageProps = {
  searchParams: { q?: string };
};

async function SearchResults({ query }: { query: string }) {
  let results = [];
  let error = null;

  try {
    const searchData = await searchAnime(query);
    results = searchData.results;
  } catch (e: any) {
    error = e.message;
  }
  
  return (
    <>
      {error && <p className="text-destructive text-center">{error}</p>}
      {!error && results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {results.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        !error && <p className="text-center text-muted-foreground">No results found for &quot;{query}&quot;.</p>
      )}
    </>
  )
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-foreground font-headline">
        {query ? `Search Results for "${query}"` : 'Search'}
      </h1>
      {query ? (
        <Suspense fallback={<p>Loading...</p>}>
           <SearchResults query={query} />
        </Suspense>
      ) : (
        <p className="text-center text-muted-foreground">Please enter a search term to begin.</p>
      )}
    </div>
  );
}
