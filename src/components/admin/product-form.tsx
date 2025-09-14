'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Product } from '@/lib/types';
import {
  generateDescriptionAction,
  suggestCategoriesAction,
} from '@/lib/actions';
import { useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Lightbulb, X, Upload, GalleryHorizontal } from 'lucide-react';
import { Badge } from '../ui/badge';
import Image from 'next/image';
import { GalleryDialog } from './gallery-dialog';
import { optimizeProductImage } from '@/ai/flows/optimize-product-images';

const formSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  keywords: z.string().optional(),
  description: z.string().min(10, 'Description is required'),
  link: z.string().url('Must be a valid URL'),
  imageUrl: z.string().min(1, 'Image is required'),
  categories: z.array(z.string()).min(1, 'At least one category is required'),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  product: Product | null;
  onSubmit: (data: Product) => void;
  onCancel: () => void;
}

export function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: product?.title || '',
      keywords: '',
      description: product?.description || '',
      link: product?.link || '',
      imageUrl: product?.imageUrl || '',
      categories: product?.categories || [],
    },
  });

  const currentTitle = useWatch({ control: form.control, name: 'title' });
  const currentKeywords = useWatch({ control: form.control, name: 'keywords' });
  const currentDescription = useWatch({ control: form.control, name: 'description' });
  const currentImageUrl = useWatch({ control: form.control, name: 'imageUrl' });

  const handleGenerateDescription = async () => {
    if (!currentTitle) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a title first.',
      });
      return;
    }
    setIsGenerating(true);
    const result = await generateDescriptionAction({
      title: currentTitle,
      keywords: currentKeywords || '',
    });
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error,
      });
    } else if (result.description) {
      form.setValue('description', result.description);
      toast({ title: 'Success', description: 'Description generated!' });
    }
    setIsGenerating(false);
  };

  const handleSuggestCategories = async () => {
    if (!currentTitle || !currentDescription) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please provide a title and description.',
      });
      return;
    }
    setIsSuggesting(true);
    const result = await suggestCategoriesAction({
      title: currentTitle,
      description: currentDescription,
    });
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Suggestion Failed',
        description: result.error,
      });
    } else if (result.categories) {
      const newCats = Array.from(new Set([...form.getValues('categories'), ...result.categories]));
      form.setValue('categories', newCats);
      toast({ title: 'Success', description: 'Categories suggested!' });
    }
    setIsSuggesting(false);
  };
  
  const addCategory = () => {
    if (newCategory && !form.getValues('categories').includes(newCategory)) {
      form.setValue('categories', [...form.getValues('categories'), newCategory]);
      setNewCategory('');
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    form.setValue(
      'categories',
      form.getValues('categories').filter(cat => cat !== categoryToRemove)
    );
  };

  const handleSubmit = (values: ProductFormValues) => {
    const finalData: Product = {
      ...values,
      id: product?.id || `prod_${Date.now()}`,
      imageHint: product?.imageHint || values.title.toLowerCase().split(' ').slice(0,2).join(' '),
    };
    onSubmit(finalData);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        form.setValue('imageUrl', dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageSelect = (imageUrl: string, imageHint: string) => {
    form.setValue('imageUrl', imageUrl);
    form.setValue('title', form.getValues('title') || imageHint.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    setIsGalleryOpen(false);
  };

  const handleOptimizeImage = async () => {
    if (!currentImageUrl) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select an image first.',
      });
      return;
    }
    setIsOptimizing(true);
    try {
      const result = await optimizeProductImage({ photoDataUri: currentImageUrl });
      if (result.optimizedPhotoDataUri) {
        form.setValue('imageUrl', result.optimizedPhotoDataUri);
        toast({ title: 'Success', description: 'Image optimized!' });
      } else {
        throw new Error('Optimization returned no image.');
      }
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Optimization Failed',
        description: 'Could not optimize the image.',
      });
      console.error(error);
    }
    setIsOptimizing(false);
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Ergonomic Office Chair" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Keywords</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., comfort, support, mesh" {...field} />
                  </FormControl>
                  <FormDescription>Used for AI generation.</FormDescription>
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>Description</FormLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleGenerateDescription}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Generate
                  </Button>
                </div>
                <FormControl>
                  <Textarea rows={5} placeholder="Product description..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="imageUrl"
            render={() => (
              <FormItem>
                <FormLabel>Product Image</FormLabel>
                 <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload File
                    </Button>
                     <Button type="button" variant="outline" onClick={() => setIsGalleryOpen(true)}>
                      <GalleryHorizontal className="mr-2 h-4 w-4" />
                      Choose from Gallery
                    </Button>
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleOptimizeImage}
                        disabled={isOptimizing || !currentImageUrl}
                      >
                        {isOptimizing ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Optimize
                      </Button>
                    <Input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange}
                      className="hidden"
                      accept="image/*"
                    />
                </div>
                {currentImageUrl && (
                  <div className="relative mt-4 w-full max-w-sm rounded-md border p-2">
                     <Image
                      src={currentImageUrl}
                      alt="Product preview"
                      width={400}
                      height={300}
                      className="rounded-md object-contain"
                    />
                  </div>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="categories"
            render={() => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>Categories</FormLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleSuggestCategories}
                    disabled={isSuggesting}
                  >
                    {isSuggesting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Lightbulb className="mr-2 h-4 w-4" />
                    )}
                    Suggest
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                      placeholder="Add a category"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCategory(); } }}
                  />
                  <Button type="button" onClick={addCategory}>Add</Button>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {form.getValues('categories').map(cat => (
                    <Badge key={cat} variant="secondary">
                      {cat}
                      <button type="button" onClick={() => removeCategory(cat)} className="ml-2 rounded-full p-0.5 hover:bg-destructive/20">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
              control={form.control}
              name="link"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Link</FormLabel>
                  <FormControl>
                    <Input type="url" placeholder="https://example.com/product" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
         
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">Save Product</Button>
          </div>
        </form>
      </Form>
      <GalleryDialog 
        isOpen={isGalleryOpen} 
        onOpenChange={setIsGalleryOpen} 
        onImageSelect={handleImageSelect} 
      />
    </>
  );
}
