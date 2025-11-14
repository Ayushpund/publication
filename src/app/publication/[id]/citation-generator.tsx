'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Copy, Quote } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type PaperInfo = {
  title: string;
  authors: string[];
  publicationDate: string;
};

function generateCitation(paper: PaperInfo, style: 'APA' | 'MLA' | 'Chicago') {
  const authorsArray = paper.authors.map(a => a.trim());
  const year = new Date(paper.publicationDate).getFullYear();
  const title = paper.title;

  switch (style) {
    case 'APA':
      const apaAuthors = authorsArray.length > 1 
        ? `${authorsArray.slice(0, -1).join(', ')} & ${authorsArray.slice(-1)}`
        : authorsArray[0];
      return `${apaAuthors}. (${year}). ${title}. ScholarSphere.`;
    case 'MLA':
      const mlaAuthors = authorsArray.join(', ');
      return `${mlaAuthors}. "${title}." ScholarSphere, ${year}.`;
    case 'Chicago':
      const chicagoAuthors = authorsArray.join(', ');
      return `${chicagoAuthors}. ${year}. "${title}." ScholarSphere.`;
    default:
      return '';
  }
}

export function CitationGenerator({ paper }: { paper: PaperInfo }) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('APA');
  const citationText = generateCitation(paper, activeTab as 'APA' | 'MLA' | 'Chicago');

  const handleCopy = () => {
    navigator.clipboard.writeText(citationText);
    toast({ title: 'Copied to clipboard!' });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Citation</CardTitle>
      </CardHeader>
      <CardContent>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              <Quote className="mr-2 h-4 w-4" />
              Generate Citation
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate Citation</DialogTitle>
              <DialogDescription>
                Copy the citation in your desired format.
              </DialogDescription>
            </DialogHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="APA">APA</TabsTrigger>
                <TabsTrigger value="MLA">MLA</TabsTrigger>
                <TabsTrigger value="Chicago">Chicago</TabsTrigger>
              </TabsList>
              <TabsContent value="APA">
                <CitationDisplay text={generateCitation(paper, 'APA')} onCopy={handleCopy} />
              </TabsContent>
              <TabsContent value="MLA">
                <CitationDisplay text={generateCitation(paper, 'MLA')} onCopy={handleCopy} />
              </TabsContent>
              <TabsContent value="Chicago">
                <CitationDisplay text={generateCitation(paper, 'Chicago')} onCopy={handleCopy} />
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}

function CitationDisplay({ text, onCopy }: { text: string; onCopy: () => void }) {
  return (
    <div className="relative mt-4">
      <Textarea value={text} readOnly rows={4} className="pr-10 bg-muted" />
      <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={onCopy} title="Copy citation">
        <Copy className="h-4 w-4" />
      </Button>
    </div>
  );
}
