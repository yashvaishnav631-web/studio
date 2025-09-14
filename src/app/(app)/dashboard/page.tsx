'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import type { Product } from '@/lib/types';
import { Search, PlusCircle, PackageOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/hooks/use-product-store';

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();
  const { products, incrementReach } = useProductStore();

  const filteredProducts = useMemo(() => {
    let productList: Product[] = products;

    if (searchTerm) {
      productList = productList.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return productList;
  }, [searchTerm, products]);
  
  const handleProductView = (productId: string) => {
    incrementReach(productId);
  };

  return (
    <div className="container mx-auto">
      <div className="mb-8 space-y-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to our store!</h1>
          <p className="mt-2 text-muted-foreground">Please choose your products.</p>
        </div>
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
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onView={handleProductView} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border bg-card py-20 text-center shadow-sm">
            <PackageOpen className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-6 text-2xl font-bold tracking-tight text-foreground">No Products Found</h3>
            <p className="mt-2 max-w-sm text-muted-foreground">
              {searchTerm 
                ? "Your search did not return any results. Please try a different keyword." 
                : "It looks like you haven't added any products. Click the button below to get started."
              }
            </p>
            {!searchTerm && (
                <Button className="mt-6" onClick={() => router.push('/admin')}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Your First Product
                </Button>
            )}
        </div>
      )}
    </div>
  );
}
