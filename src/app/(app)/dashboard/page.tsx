'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { products as allProducts, allCategories } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Search, PlusCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();

  const filteredProducts = useMemo(() => {
    let products: Product[] = allProducts;

    if (selectedCategory) {
      products = products.filter((product) =>
        product.categories.includes(selectedCategory)
      );
    }

    if (searchTerm) {
      products = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return products;
  }, [searchTerm, selectedCategory]);

  return (
    <div className="container mx-auto">
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Product Dashboard</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="w-full rounded-lg bg-card pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={!selectedCategory ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Button>
          {allCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-20 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-foreground">No Products Yet</h3>
            <p className="mt-2 max-w-sm text-muted-foreground">It looks like you haven't added any products. Click the button below to get started.</p>
            <Button className="mt-6" onClick={() => router.push('/admin')}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Your First Product
            </Button>
        </div>
      )}
    </div>
  );
}
