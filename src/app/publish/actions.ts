'use server';

import { plagiarismCheck, type PlagiarismCheckOutput } from "@/ai/flows/plagiarism-check";
import { z } from "zod";

const publishSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters long.'),
  authors: z.array(z.string().min(3, 'Author name must be at least 3 characters.')).min(1, 'At least one author is required.'),
  abstract: z.string().min(50, 'Abstract must be at least 50 characters long.'),
  plagiarismCheck: z.boolean().default(false),
});

export type FormState = {
  message: string;
  plagiarismResult?: PlagiarismCheckOutput;
  publicationId?: string;
  title?: string;
  authors?: string;
  isSuccess?: boolean;
  errors?: {
    title?: string[];
    authors?: string[];
    abstract?: string[];
    file?: string[];
    _form?: string[];
  };
}

export async function handlePublish(prevState: FormState, formData: FormData): Promise<FormState> {
  const file = formData.get('file') as File;
  if (!file || file.size === 0 || file.type !== 'application/pdf') {
    return {
      message: 'A valid PDF file is required.',
      errors: { file: ['A valid PDF file is required.'] }
    };
  }

  const authors = [
    formData.get('author1'),
    formData.get('author2'),
    formData.get('author3'),
    formData.get('author4'),
  ].filter((author): author is string => !!author);


  const validatedFields = publishSchema.safeParse({
    title: formData.get('title'),
    authors: authors,
    abstract: formData.get('abstract'),
    plagiarismCheck: formData.get('plagiarismCheck') === 'on',
  });

  if (!validatedFields.success) {
    return {
      message: 'Please correct the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  let plagiarismResult: PlagiarismCheckOutput | undefined;
  if (validatedFields.data.plagiarismCheck) {
    // In a real app, we would read the PDF content. Here we'll use the abstract.
    const fileContent = validatedFields.data.abstract;
    
    try {
      plagiarismResult = await plagiarismCheck({
        paperContent: fileContent,
        reportInclusionThreshold: 0.5,
      });
    } catch (e) {
      console.error(e);
      return { 
        message: 'An error occurred during the plagiarism check.',
        errors: { _form: ['An error occurred during the plagiarism check.'] }
      };
    }
  }

  // Simulate saving the paper and generating an ID
  const publicationId = `pub-${Date.now()}`;
  
  return {
    message: 'Publication successful!',
    isSuccess: true,
    publicationId: publicationId,
    title: validatedFields.data.title,
    authors: validatedFields.data.authors.join(','),
    plagiarismResult: plagiarismResult,
  };
}
