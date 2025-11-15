'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, PlusSquare, User, Clapperboard } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNavBar() {
  const pathname = usePathname();
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-background/50 backdrop-blur-sm border-t border-border/50 z-50">
      <div className="grid grid-cols-5 items-center h-full max-w-md mx-auto px-2">
        <Link href="/" className={cn("flex flex-col items-center justify-center text-xs font-semibold gap-1", pathname === '/' ? 'text-primary' : 'text-foreground/70 hover:text-foreground')}>
          <Home className="w-6 h-6" />
          Home
        </Link>
        <Link href="/discover" className={cn("flex flex-col items-center justify-center text-xs font-semibold gap-1", pathname === '/discover' ? 'text-primary' : 'text-foreground/70 hover:text-foreground')}>
          <Search className="w-6 h-6" />
          Discover
        </Link>
        <div className="flex justify-center">
            <button className="h-10 w-16 flex items-center justify-center rounded-lg bg-gradient-to-tr from-accent to-primary text-primary-foreground shadow-lg transform hover:scale-105 transition-transform">
                <PlusSquare className="w-7 h-7" />
            </button>
        </div>
        <Link href="/subscriptions" className={cn("flex flex-col items-center justify-center text-xs font-semibold gap-1", pathname === '/subscriptions' ? 'text-primary' : 'text-foreground/70 hover:text-foreground')}>
            <Clapperboard className="w-6 h-6" />
            Subs
        </Link>
        <Link href="/profile/me" className={cn("flex flex-col items-center justify-center text-xs font-semibold gap-1", pathname.startsWith('/profile') ? 'text-primary' : 'text-foreground/70 hover:text-foreground')}>
          <User className="w-6 h-6" />
          Profile
        </Link>
      </div>
    </nav>
  );
}
