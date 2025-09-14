'use client';

import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PackageOpen } from 'lucide-react';

export default function UserProfilePage({ params }: { params: { username: string } }) {
  const { username } = params;
  
  // In a real app, you would fetch user data and their products based on the username
  const userProducts: Product[] = products;
  const user = {
    name: "User",
    avatarUrl: "https://picsum.photos/seed/avatar/100/100",
    bio: "Curator of fine products and digital goods. Welcome to my hub!"
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">@{username}</h1>
          <p className="text-muted-foreground">{user.bio}</p>
        </div>
      </div>
      
      <div>
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Products</h2>
        {userProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {userProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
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
