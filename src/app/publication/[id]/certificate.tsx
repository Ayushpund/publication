'use client';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useEffect, useState } from 'react';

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
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [publicationUrl, setPublicationUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = window.location.href;
      setPublicationUrl(url);
      setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(url)}`);
    }
  }, []);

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
      <div className="printable-area bg-card border-8 border-primary p-8 shadow-2xl aspect-[1.414/1] flex flex-col items-center justify-center text-center relative">
        <div className="absolute inset-0 border-4 border-accent m-2 rounded-lg"></div>
        <div className="relative z-10 w-full max-w-3xl mx-auto space-y-6">
          <h1 className="font-headline text-5xl font-bold text-primary">Certificate of Publication</h1>
          <p className="text-xl">This is to certify that the research paper titled</p>
          <h2 className="text-3xl font-semibold text-accent-foreground italic">"{paper.title}"</h2>
          <p className="text-xl">Authored by</p>
          <h3 className="text-2xl font-medium text-primary">{paper.authors.join(', ')}</h3>
          <p className="text-xl">
            has been successfully published in <span className="font-semibold">ScholarSphere</span> on
          </p>
          <p className="text-2xl font-medium">{new Date(paper.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <div className="flex items-center justify-between pt-8 w-full">
            <div className="text-left w-1/3">
              {qrCodeUrl && (
                <>
                  <Image
                    src={qrCodeUrl}
                    alt="Publication QR Code"
                    width={80}
                    height={80}
                    className='mx-auto'
                  />
                  <p className="font-mono text-xs text-center mt-1">Verify Publication</p>
                </>
              )}
            </div>
            <div className="relative h-28 w-28 w-1/3">
              {sealImage && (
                <Image
                  src={sealImage.imageUrl}
                  alt={sealImage.description}
                  data-ai-hint={sealImage.imageHint}
                  width={112}
                  height={112}
                />
              )}
            </div>
            <div className="text-right w-1/3">
              <p className="font-semibold">Date of Issue:</p>
              <p>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="font-semibold mt-2">Publication ID:</p>
              <p className="font-mono text-sm">{paper.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
