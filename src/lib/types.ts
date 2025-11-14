export interface Paper {
  id: string;
  title: string;
  authors: string[];
  publicationDate: string;
  abstract: string;
  status: 'Published' | 'In Review' | 'Rejected';
}
