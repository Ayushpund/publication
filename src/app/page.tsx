import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="container">
      <section className="py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary font-headline">
              Publish Your Research with Confidence
            </h1>
            <p className="text-lg text-muted-foreground">
              ScholarSphere offers a streamlined, transparent, and instant
              publishing process. Upload your paper, get an optional AI-powered
              plagiarism check, and receive your publication certificate in moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="font-semibold">
                <Link href="/publish">
                  Publish Your Paper
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-semibold">
                <Link href="/search">
                  Explore Research
                </Link>
              </Button>
            </div>
          </div>
          <div className="bg-card p-8 rounded-xl border">
            <h3 className="text-xl font-semibold mb-4 text-primary">Core Features</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Instant Publication:</strong> Go from submission to published in minutes.
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Automated Certificates:</strong> Receive a verifiable publication certificate instantly.
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">AI Plagiarism Check:</strong> Ensure originality with our integrated tool.
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Powerful Search:</strong> Discover relevant papers with our efficient search engine.
                </span>
              </li>
               <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Citation Tools:</strong> Generate citations in multiple formats with a single click.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
