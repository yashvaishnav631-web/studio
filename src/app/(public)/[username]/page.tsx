'use client';

import { ProductCard } from '@/components/product-card';
import type { Product } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PackageOpen } from 'lucide-react';
import { useUserStore } from '@/hooks/use-user-store';
import { useProductStore } from '@/hooks/use-product-store';

export default function UserProfilePage({ params }: { params: { username: string } }) {
  const { username } = params;
  const { name, avatarUrl, bio } = useUserStore();
  const { products: userProducts, incrementReach } = useProductStore();
  
  const handleProductView = (productId: string) => {
    incrementReach(productId);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">@{username}</h1>
          <p className="text-muted-foreground">{bio}</p>
        </div>
      </div>
      
      <div>
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Products</h2>
        {userProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {userProducts.map((product) => (
              <ProductCard key={product.id} product={product} onView={handleProductView}/>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card py-20 text-center shadow-sm">
            <PackageOpen className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-6 text-2xl font-bold tracking-tight text-foreground">No Products Yet</h3>
            <p className="mt-2 max-w-sm text-muted-foreground">
              This user hasn't added any products. Check back later!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
