'use client';

import create from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/lib/types';

interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  incrementReach: (productId: string) => void;
}

const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      products: [],
      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (product) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === product.id ? product : p
          ),
        })),
      deleteProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        })),
      incrementReach: (productId) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, reach: (p.reach || 0) + 1 } : p
          ),
        })),
    }),
    {
      name: 'product-storage',
    }
  )
);

export { useProductStore };
