'use server';

/**
 * @fileOverview An AI agent for optimizing product images for web display.
 *
 * - optimizeProductImage - A function that optimizes a product image.
 * - OptimizeProductImageInput - The input type for the optimizeProductImage function.
 * - OptimizeProductImageOutput - The return type for the optimizeProductImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeProductImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A product photo as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type OptimizeProductImageInput = z.infer<typeof OptimizeProductImageInputSchema>;

const OptimizeProductImageOutputSchema = z.object({
  optimizedPhotoDataUri: z
    .string()
    .describe("The optimized product photo as a data URI."),
});
export type OptimizeProductImageOutput = z.infer<typeof OptimizeProductImageOutputSchema>;

export async function optimizeProductImage(
  input: OptimizeProductImageInput
): Promise<OptimizeProductImageOutput> {
  return optimizeProductImageFlow(input);
}

const optimizeProductImageFlow = ai.defineFlow(
  {
    name: 'optimizeProductImageFlow',
    inputSchema: OptimizeProductImageInputSchema,
    outputSchema: OptimizeProductImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: 'optimize this image for web display, resize to 500px width, compress to reduce file size'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    return {optimizedPhotoDataUri: media.url!};
  }
);
