import { notFound } from 'next/navigation';
import { Certificate } from './certificate';
import { CitationGenerator } from './citation-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type PublicationPageProps = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export default function PublicationPage({ params, searchParams }: PublicationPageProps) {
  const { id } = params;
  const title = typeof searchParams.title === 'string' ? searchParams.title : 'Untitled Paper';
  const allAuthors = typeof searchParams.authors === 'string' ? searchParams.authors.split(',').filter(a => a.trim() !== '') : ['Unknown Author'];
  const publicationDate = typeof searchParams.date === 'string' ? searchParams.date : new Date().toISOString().split('T')[0];
  const singleAuthor = typeof searchParams.author === 'string' ? searchParams.author : undefined;

  if (!id) {
    notFound();
  }

  const paper = { id, title, authors: allAuthors, publicationDate };
  
  const authorsToDisplay = singleAuthor && allAuthors.includes(singleAuthor) ? [singleAuthor] : allAuthors;

  return (
    <div className="container py-12">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {authorsToDisplay.map((author, index) => (
            <Certificate key={index} paper={{ ...paper, author }} />
          ))}
        </div>
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Publication Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-muted-foreground">Title</p>
                <p>{paper.title}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Authors</p>
                <p>{paper.authors.join(', ')}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Publication ID</p>
                <p className="font-mono text-xs">{paper.id}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Publication Date</p>
                <p>{new Date(paper.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </CardContent>
          </Card>
          <CitationGenerator paper={paper} />
        </div>
      </div>
    </div>
  );
}
