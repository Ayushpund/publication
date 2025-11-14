'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { mockPapers } from '@/lib/mock-data';
import type { Paper } from '@/lib/types';
import { Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Paper[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setResults([]);
      setHasSearched(true);
      return;
    }
    const lowerCaseQuery = query.toLowerCase();
    const filteredPapers = mockPapers.filter(paper => 
      paper.title.toLowerCase().includes(lowerCaseQuery) ||
      paper.authors.some(author => author.toLowerCase().includes(lowerCaseQuery)) ||
      paper.abstract.toLowerCase().includes(lowerCaseQuery)
    );
    setResults(filteredPapers);
    setHasSearched(true);
  };

  return (
    <div>
      <form onSubmit={handleSearch} className="flex w-full items-center space-x-2 mb-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            type="text" 
            placeholder="Search by keyword, author, or title..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-12 text-base pl-10"
          />
        </div>
        <Button type="submit" size="lg">
          Search
        </Button>
      </form>

      <div className="space-y-4">
        {hasSearched && results.length === 0 && (
          <div className="text-center py-10 border border-dashed rounded-lg">
            <p className="text-lg font-medium">No results found for "{query}"</p>
            <p className="text-muted-foreground">Try a different search term.</p>
          </div>
        )}
        {results.map(paper => {
          const queryParams = new URLSearchParams();
          queryParams.set('title', paper.title);
          queryParams.set('authors', paper.authors.join(','));
          queryParams.set('date', paper.publicationDate);
          
          return (
            <Card key={paper.id}>
              <CardHeader>
                <CardTitle>{paper.title}</CardTitle>
                <CardDescription>{paper.authors.join(', ')} - Published on {new Date(paper.publicationDate).toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-2">{paper.abstract}</p>
              </CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 h-auto">
                   <Link href={`/publication/${paper.id}?${queryParams.toString()}`}>
                     Read More <ArrowRight className="ml-1 h-4 w-4" />
                   </Link>
                 </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
