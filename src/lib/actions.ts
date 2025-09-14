'use server';

import {
  generateProductDescription,
  GenerateProductDescriptionInput,
} from '@/ai/flows/generate-product-description';
import {
  suggestProductCategories,
  SuggestProductCategoriesInput,
} from '@/ai/flows/suggest-product-categories';
import { z } from 'zod';

const generateDescriptionSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  keywords: z.string(),
});

export async function generateDescriptionAction(
  input: GenerateProductDescriptionInput
) {
  const parsedInput = generateDescriptionSchema.safeParse(input);
  if (!parsedInput.success) {
    return { error: parsedInput.error.errors.map((e) => e.message).join(', ') };
  }
  try {
    const result = await generateProductDescription(parsedInput.data);
    return { description: result.description };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate description due to a server error.' };
  }
}

const suggestCategoriesSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

export async function suggestCategoriesAction(
  input: SuggestProductCategoriesInput
) {
  const parsedInput = suggestCategoriesSchema.safeParse(input);
  if (!parsedInput.success) {
    return { error: parsedInput.error.errors.map((e) => e.message).join(', ') };
  }
  try {
    const result = await suggestProductCategories(parsedInput.data);
    return { categories: result.categories };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to suggest categories due to a server error.' };
  }
}
