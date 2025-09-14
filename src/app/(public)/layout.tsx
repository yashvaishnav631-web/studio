import Image from 'next/image';
import Link from 'next/link';
import { Store } from 'lucide-react';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Store className="h-7 w-7 text-primary" />
            <h1 className="text-xl">Link Hub</h1>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 lg:p-8">{children}</main>
      <footer className="border-t py-6">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Link Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
