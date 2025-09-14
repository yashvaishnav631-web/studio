// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting product categories based on the product title and description.
 *
 * - suggestProductCategories - A function that takes product information as input and returns suggested categories.
 * - SuggestProductCategoriesInput - The input type for the suggestProductCategories function.
 * - SuggestProductCategoriesOutput - The return type for the suggestProductCategories function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductCategoriesInputSchema = z.object({
  title: z.string().describe('The title of the product.'),
  description: z.string().describe('A detailed description of the product.'),
});
export type SuggestProductCategoriesInput = z.infer<
  typeof SuggestProductCategoriesInputSchema
>;

const SuggestProductCategoriesOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe('An array of suggested product categories.'),
});
export type SuggestProductCategoriesOutput = z.infer<
  typeof SuggestProductCategoriesOutputSchema
>;

export async function suggestProductCategories(
  input: SuggestProductCategoriesInput
): Promise<SuggestProductCategoriesOutput> {
  return suggestProductCategoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProductCategoriesPrompt',
  input: {schema: SuggestProductCategoriesInputSchema},
  output: {schema: SuggestProductCategoriesOutputSchema},
  prompt: `You are an expert in product categorization for e-commerce.
  Given the following product title and description, suggest a list of relevant product categories.
  The categories should be specific and appropriate for use in an online store.
  Return only the categories, and nothing else.

  Title: {{{title}}}
  Description: {{{description}}}

  Categories:`, 
});

const suggestProductCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestProductCategoriesFlow',
    inputSchema: SuggestProductCategoriesInputSchema,
    outputSchema: SuggestProductCategoriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
