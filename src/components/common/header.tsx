import Link from 'next/link';
import { BookMarked, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">
            ScholarSphere
          </span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm lg:flex lg:gap-6">
          <Link href="/publish" className="text-foreground/60 transition-colors hover:text-foreground/80">
            Publish
          </Link>
          <Link href="/search" className="text-foreground/60 transition-colors hover:text-foreground/80">
            Search
          </Link>
          <Link href="/dashboard" className="text-foreground/60 transition-colors hover:text-foreground/80">
            Dashboard
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild>
            <Link href="/publish">
              <BookMarked className="mr-2 h-4 w-4" />
              Publish Paper
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
