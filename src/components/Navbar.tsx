'use client';

import Link from 'next/link';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-primary/25 transition-all">
            n
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">
            n8n<span className="text-primary">Feed</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="https://n8n.io" target="_blank" className="hover:text-primary transition-colors">
            Official Site
          </Link>
          <Link href="https://www.reddit.com/r/n8n" target="_blank" className="hover:text-primary transition-colors">
            r/n8n
          </Link>
        </nav>
      </div>
    </header>
  );
}
