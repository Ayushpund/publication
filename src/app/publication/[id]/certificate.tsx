'use client';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type PaperInfo = {
  id: string;
  title: string;
  authors: string[];
  publicationDate: string;
};

const sealImage = PlaceHolderImages.find(img => img.id === 'certificate-seal');

function CertificateControls({ onDownload }: { onDownload: () => void }) {
  return (
    <div className="absolute top-4 right-4 print:hidden">
      <Button onClick={onDownload}>
        <Download className="mr-2 h-4 w-4" />
        Download
      </Button>
    </div>
  );
}

export function Certificate({ paper }: { paper: PaperInfo }) {
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative">
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-area, .printable-area * {
            visibility: visible;
          }
          .printable-area {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            border: none;
            box-shadow: none;
          }
        }
        @page {
          size: A4 landscape;
          margin: 0;
        }
      `}</style>
      <CertificateControls onDownload={handlePrint} />
      <div className="printable-area bg-card border-8 border-primary p-8 shadow-2xl aspect-[1.414/1] flex flex-col items-center justify-center text-center">
        <div className="w-full max-w-2xl mx-auto space-y-6">
          <h1 className="font-headline text-4xl font-bold text-primary">Certificate of Publication</h1>
          <p className="text-lg">This is to certify that the research paper titled</p>
          <h2 className="text-2xl font-semibold text-accent-foreground italic">"{paper.title}"</h2>
          <p className="text-lg">Authored by</p>
          <h3 className="text-xl font-medium text-primary">{paper.authors.join(', ')}</h3>
          <p className="text-lg">
            has been successfully published in <span className="font-semibold">ScholarSphere</span> on
          </p>
          <p className="text-xl font-medium">{new Date(paper.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <div className="flex items-center justify-between pt-8 w-full">
            <div className="text-left">
              <p className="font-semibold">Publication ID:</p>
              <p className="font-mono text-sm">{paper.id}</p>
            </div>
            <div className="relative h-24 w-24">
              {sealImage && (
                <Image
                  src={sealImage.imageUrl}
                  alt={sealImage.description}
                  data-ai-hint={sealImage.imageHint}
                  width={100}
                  height={100}
                />
              )}
            </div>
            <div className="text-right">
              <p className="font-semibold">Date of Issue:</p>
              <p>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
