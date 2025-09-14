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
          <Store className="h-7 w-7 text-primary" />
          <h1>Link Hub</h1>
        </div>
      {children}
    </main>
  );
}
