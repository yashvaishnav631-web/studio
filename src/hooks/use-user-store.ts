'use client';

import create from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  name: string;
  username: string;
  email: string;
  bio: string;
  avatarUrl: string;
}

interface UserStore extends UserState {
  setUser: (user: Partial<UserState>) => void;
}

const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      name: 'User',
      username: 'user',
      email: 'user@example.com',
      bio: 'Curator of fine products and digital goods. Welcome to my hub!',
      avatarUrl: 'https://picsum.photos/seed/avatar/100/100',
      setUser: (user) => set((state) => ({ ...state, ...user })),
    }),
    {
      name: 'user-storage', // unique name
    }
  )
);

export { useUserStore };
