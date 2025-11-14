import { mockPapers } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Eye, Download } from 'lucide-react';

export default function DashboardPage() {
  // In a real app, you would fetch papers for the logged-in user.
  const papers = mockPapers;

  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Author Dashboard</CardTitle>
          <CardDescription>Manage your published papers and view their status.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50%]">Title</TableHead>
                  <TableHead>Publication Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {papers.map((paper) => {
                  const queryParams = new URLSearchParams();
                  queryParams.set('title', paper.title);
                  queryParams.set('authors', paper.authors.join(','));
                  queryParams.set('date', paper.publicationDate);
                  
                  return (
                    <TableRow key={paper.id}>
                      <TableCell>
                        <div className="font-medium">{paper.title}</div>
                        <div className="text-sm text-muted-foreground">{paper.authors.join(', ')}</div>
                      </TableCell>
                      <TableCell>
                        {new Date(paper.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{paper.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button asChild variant="ghost" size="icon" title="View Publication">
                            <Link href={`/publication/${paper.id}?${queryParams.toString()}`}>
                              <Eye className="h-4 w-4" />
                              <span className="sr-only">View Publication</span>
                            </Link>
                          </Button>
                          <Button asChild variant="ghost" size="icon" title="Download Certificate">
                            <Link href={`/publication/${paper.id}?${queryParams.toString()}`}>
                              <Download className="h-4 w-4" />
                              <span className="sr-only">Download Certificate</span>
                            </Link>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
