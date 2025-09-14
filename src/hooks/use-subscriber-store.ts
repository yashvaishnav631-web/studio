'use client';

import create from 'zustand';
import { persist } from 'zustand/middleware';

interface SubscriberState {
  emails: string[];
  addEmail: (email: string) => void;
}

const useSubscriberStore = create<SubscriberState>()(
  persist(
    (set, get) => ({
      emails: [],
      addEmail: (email) => {
        const { emails } = get();
        if (!emails.includes(email)) {
          set({ emails: [...emails, email] });
        }
      },
    }),
    {
      name: 'subscriber-storage',
    }
  )
);

export { useSubscriberStore };
