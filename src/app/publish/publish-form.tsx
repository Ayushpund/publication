'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';

import { handlePublish, type FormState } from './actions';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, Loader2, FileText, AlertCircle, Sparkles } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
      Publish Now
    </Button>
  );
}

export function PublishForm() {
  const [state, formAction] = useActionState(handlePublish, initialState);
  const { toast } = useToast();
  const router = useRouter();
  const [showPlagiarismDialog, setShowPlagiarismDialog] = useState(false);

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        title: 'Error publishing paper',
        description: state.message,
        variant: 'destructive',
      });
    }
    if (state.isSuccess) {
      if (state.plagiarismResult && !state.plagiarismResult.isOriginal) {
        setShowPlagiarismDialog(true);
      } else {
        toast({
          title: 'Success!',
          description: 'Your paper has been published.',
        });
        const queryParams = new URLSearchParams();
        if (state.title) queryParams.set('title', state.title);
        if (state.authors) queryParams.set('authors', state.authors);
        queryParams.set('date', new Date().toISOString().split('T')[0]);
        router.push(`/publication/${state.publicationId}?${queryParams.toString()}`);
      }
    }
  }, [state, toast, router]);

  const handleDialogClose = () => {
    setShowPlagiarismDialog(false);
    toast({
      title: 'Success!',
      description: 'Your paper has been published.',
    });
    const queryParams = new URLSearchParams();
    if (state.title) queryParams.set('title', state.title);
    if (state.authors) queryParams.set('authors', state.authors);
    queryParams.set('date', new Date().toISOString().split('T')[0]);
    router.push(`/publication/${state.publicationId}?${queryParams.toString()}`);
  };

  return (
    <>
      <form action={formAction} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Paper Title</Label>
          <Input id="title" name="title" placeholder="e.g., The Future of Artificial Intelligence" required />
          {state.errors?.title && <p className="text-sm text-destructive">{state.errors.title[0]}</p>}
        </div>
        <div className="space-y-4">
            <Label>Author(s)</Label>
            <Input name="author1" placeholder="Author 1 (required)" required />
            <Input name="author2" placeholder="Author 2 (optional)" />
            <Input name="author3" placeholder="Author 3 (optional)" />
            <Input name="author4" placeholder="Author 4 (optional)" />
            {state.errors?.authors && state.errors.authors.map((error, i) => (
              <p key={i} className="text-sm text-destructive">{error}</p>
            ))}
        </div>
        <div className="space-y-2">
          <Label htmlFor="abstract">Abstract</Label>
          <Textarea id="abstract" name="abstract" placeholder="A brief summary of your research..." rows={6} required />
          {state.errors?.abstract && <p className="text-sm text-destructive">{state.errors.abstract[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="file">Research Paper (PDF)</Label>
          <div className="flex items-center gap-2 rounded-md border bg-background px-3">
            <FileText className="h-5 w-5 text-muted-foreground"/>
            <Input id="file" name="file" type="file" accept=".pdf" required className="border-0 px-0 shadow-none focus-visible:ring-0 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"/>
          </div>
          {state.errors?.file && <p className="text-sm text-destructive">{state.errors.file[0]}</p>}
        </div>
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="plagiarismCheck" className="flex items-center gap-2 font-medium">
              <Sparkles className="h-4 w-4 text-accent" />
              Enable AI Plagiarism Check
            </Label>
            <p className="text-sm text-muted-foreground">
              Check your paper for originality using our AI tool.
            </p>
          </div>
          <Switch id="plagiarismCheck" name="plagiarismCheck" />
        </div>
        <SubmitButton />
      </form>
      <AlertDialog open={showPlagiarismDialog} onOpenChange={setShowPlagiarismDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-6 w-6 text-destructive" />
              Plagiarism Check Results
            </AlertDialogTitle>
            <AlertDialogDescription>
              Our AI tool has detected potential plagiarism in your submission. Please review the report. You can still proceed with publication.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="max-h-60 overflow-y-auto rounded-md border bg-muted p-4 text-sm text-muted-foreground">
            <strong>AI Report:</strong>
            <p className="mt-2 whitespace-pre-wrap">{state.plagiarismResult?.plagiarismReport || 'No detailed report available.'}</p>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleDialogClose}>
              Acknowledge & Continue to Publication
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
