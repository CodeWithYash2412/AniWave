import Link from "next/link";
import { Clapperboard } from "lucide-react";
import { AnimeSearch } from "./anime-search";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-card shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary font-headline">
          <Clapperboard className="h-8 w-8" />
          <span>AniWave Lite</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/genres">Genres</Link>
          </Button>
          <div className="w-48 md:w-64">
            <AnimeSearch />
          </div>
        </nav>
      </div>
    </header>
  );
}
