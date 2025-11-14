// Plagiarism check module, which exports the plagiarismCheck function, PlagiarismCheckInput type, and PlagiarismCheckOutput type.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PlagiarismCheckInputSchema = z.object({
  paperContent: z
    .string()
    .describe('The content of the research paper to check for plagiarism.'),
  reportInclusionThreshold: z
    .number()
    .min(0)
    .max(1)
    .default(0.8)
    .describe(
      'The threshold above which to include a plagiarism report, ranging from 0 to 1. 1 means always include a report, and 0 means to never include a report.'
    ),
});
export type PlagiarismCheckInput = z.infer<typeof PlagiarismCheckInputSchema>;

const PlagiarismCheckOutputSchema = z.object({
  isOriginal: z.boolean().describe('Whether the paper is original or not.'),
  plagiarismReport: z
    .string()
    .optional()
    .describe('A report on the plagiarism check, if plagiarism is detected.'),
});
export type PlagiarismCheckOutput = z.infer<typeof PlagiarismCheckOutputSchema>;

export async function plagiarismCheck(input: PlagiarismCheckInput): Promise<PlagiarismCheckOutput> {
  return plagiarismCheckFlow(input);
}

const plagiarismCheckPrompt = ai.definePrompt({
  name: 'plagiarismCheckPrompt',
  input: {schema: PlagiarismCheckInputSchema},
  output: {schema: PlagiarismCheckOutputSchema},
  prompt: `You are an expert on academic research and plagiarism.  You will be provided the content of a research paper, and it is your job to determine if the paper is original or not.  If the paper is not original, provide a plagiarism report.

Paper Content: {{{paperContent}}}`,
});

const plagiarismCheckFlow = ai.defineFlow(
  {
    name: 'plagiarismCheckFlow',
    inputSchema: PlagiarismCheckInputSchema,
    outputSchema: PlagiarismCheckOutputSchema,
  },
  async input => {
    const {output} = await plagiarismCheckPrompt(input);
    // If the plagiarismReport is below the inclusion threshold, null it out to save tokens.
    if (
      output?.plagiarismReport &&
      input.reportInclusionThreshold !== undefined
    ) {
      // Implement a hypothetical service that analyzes the report to give it a score.
      const reportScore = await analyzePlagiarismReport(output.plagiarismReport);
      if (reportScore < input.reportInclusionThreshold) {
        output.plagiarismReport = undefined;
      }
    }
    return output!;
  }
);

async function analyzePlagiarismReport(report: string): Promise<number> {
  // TODO: Replace with actual plagiarism report analysis logic
  // For now, return a random number between 0 and 1 to simulate the score.
  return Math.random();
}
