
'use server';

/**
 * @fileOverview Generates video captions using AI.
 *
 * - generateVideoCaption - A function that generates video captions.
 * - GenerateVideoCaptionInput - The input type for the generateVideoCaption function.
 * - GenerateVideoCaptionOutput - The return type for the generateVideoCaption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoCaptionInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'The video data as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type GenerateVideoCaptionInput = z.infer<typeof GenerateVideoCaptionInputSchema>;

const GenerateVideoCaptionOutputSchema = z.object({
  caption: z.string().describe('The generated video caption.'),
});
export type GenerateVideoCaptionOutput = z.infer<typeof GenerateVideoCaptionOutputSchema>;

export async function generateVideoCaption(input: GenerateVideoCaptionInput): Promise<GenerateVideoCaptionOutput> {
  return generateVideoCaptionFlow(input);
}

const generateVideoCaptionPrompt = ai.definePrompt({
  name: 'generateVideoCaptionPrompt',
  input: {schema: GenerateVideoCaptionInputSchema},
  output: {schema: GenerateVideoCaptionOutputSchema},
  prompt: `You are an expert in generating engaging video captions.

  Based on the video content, generate a short and catchy caption.
  Video: {{media url=videoDataUri}}`,
});

const generateVideoCaptionFlow = ai.defineFlow(
  {
    name: 'generateVideoCaptionFlow',
    inputSchema: GenerateVideoCaptionInputSchema,
    outputSchema: GenerateVideoCaptionOutputSchema,
  },
  async input => {
    const {output} = await generateVideoCaptionPrompt(input);
    return output!;
  }
);
