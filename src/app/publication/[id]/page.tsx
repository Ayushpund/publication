
import { notFound } from 'next/navigation';
import { Certificate } from './certificate';
import { CitationGenerator } from './citation-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockPapers } from '@/lib/mock-data';

type PublicationPageProps = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

function getPaperDetails(id: string, searchParams: PublicationPageProps['searchParams']) {
    const paperFromMock = mockPapers.find(p => p.id === id);

    if (paperFromMock) {
        return {
            id: paperFromMock.id,
            title: paperFromMock.title,
            authors: paperFromMock.authors,
            publicationDate: paperFromMock.publicationDate,
        }
    }
    
    // Fallback to searchParams if not found in mock data
    const title = typeof searchParams.title === 'string' ? searchParams.title : 'Untitled Paper';
    const allAuthors = typeof searchParams.authors === 'string' ? searchParams.authors.split(',').filter(a => a.trim() !== '') : ['Unknown Author'];
    const publicationDate = typeof searchParams.date === 'string' ? searchParams.date : new Date().toISOString().split('T')[0];

    return { id, title, authors: allAuthors, publicationDate };
}


export default function PublicationPage({ params, searchParams }: PublicationPageProps) {
  const { id } = params;
  
  if (!id) {
    notFound();
  }
  
  const singleAuthor = typeof searchParams.author === 'string' ? searchParams.author : undefined;
  const paperInfo = getPaperDetails(id, searchParams);

  const authorsToDisplay = singleAuthor && paperInfo.authors.includes(singleAuthor) ? [singleAuthor] : paperInfo.authors;

  const fullPaperDetails = {
    ...paperInfo,
    authors: paperInfo.authors
  };

  return (
    <div className="container py-12">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {authorsToDisplay.map((author, index) => (
            <Certificate key={index} paper={{ ...fullPaperDetails, author }} />
          ))}
        </div>
        <div className={`space-y-8 ${singleAuthor ? 'hidden' : ''}`}>
          <Card>
            <CardHeader>
              <CardTitle>Publication Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-muted-foreground">Title</p>
                <p>{fullPaperDetails.title}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Authors</p>
                <p>{fullPaperDetails.authors.join(', ')}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Publication ID</p>
                <p className="font-mono text-xs">{fullPaperDetails.id}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Publication Date</p>
                <p>{new Date(fullPaperDetails.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </CardContent>
          </Card>
          <CitationGenerator paper={fullPaperDetails} />
        </div>
      </div>
    </div>
  );
}

