import Image from 'next/image';
import Link from 'next/link';
import { Store } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
       <div className="absolute top-8 flex items-center gap-2 text-xl font-semibold text-foreground">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7 text-primary"
          >
            <path d="M21 10c-2.2 0-4-1.8-4-4s1.8-4 4-4" />
            <path d="M21 10v10" />
            <path d="M11 10H3" />
            <path d="M11 14H3" />
            <path d="M11 18H3" />
            <path d="M3 22v-2.5c0-1.4 1.1-2.5 2.5-2.5H8" />
            <path d="M18 16a2 2 0 1 1-4 0c0-1.1.9-2 2-2" />
          </svg>
          <h1>Affiliate Bay</h1>
        </div>
      {children}
    </main>
  );
}
