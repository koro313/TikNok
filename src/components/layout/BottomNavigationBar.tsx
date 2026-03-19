
"use client";

import Link from 'next/link';
import { Home, Users, MessageSquare, User as UserIcon, Plus } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navTranslations = {
  home: { en: 'Home', ar: 'الرئيسية' },
  friends: { en: 'Friends', ar: 'الأصدقاء' },
  inbox: { en: 'Inbox', ar: 'الوارد' },
  profile: { en: 'Me', ar: 'ملفي' },
};

const currentLanguage: 'ar' | 'en' = 'ar';

const navItemsConfig = [
    { href: '/', key: 'home', icon: Home },
    { href: '/friends', key: 'friends', icon: Users },
    // The upload button is a special case and will be handled separately.
    { href: '/inbox', key: 'inbox', icon: MessageSquare },
    { href: '/profile', key: 'profile', icon: UserIcon },
];

interface BottomNavigationBarProps {
  onUploadClick: () => void;
}

export function BottomNavigationBar({ onUploadClick }: BottomNavigationBarProps) {
    const pathname = usePathname();

    const leftNavItems = navItemsConfig.slice(0, 2);
    const rightNavItems = navItemsConfig.slice(2);

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-transparent z-50">
            <div className="flex h-full items-center justify-evenly px-2">
                {leftNavItems.map(item => {
                    const isActive = pathname === item.href;
                    const label = navTranslations[item.key as keyof typeof navTranslations][currentLanguage];
                    return (
                        <Link key={item.key} href={item.href} className="flex flex-col items-center justify-center w-16 h-full text-white group">
                            <item.icon className={cn("h-6 w-6 drop-shadow-md transition-transform", isActive ? "scale-110" : "text-gray-300 group-hover:scale-110")} />
                            <span className={cn("text-[10px] mt-1 drop-shadow-md transition-colors", isActive ? "font-bold" : "text-gray-300 group-hover:text-white")}>
                                {label}
                            </span>
                        </Link>
                    );
                })}

                <button
                    className="w-14 h-10 bg-white text-black rounded-lg flex items-center justify-center shadow-lg hover:bg-gray-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-95"
                    onClick={onUploadClick}
                    aria-label="Upload Video"
                >
                    <Plus className="h-5 w-5" />
                    <span className="sr-only">لقد توقفت هاذهي الواجه بالكامل وفيها اخطاء يرجا اصلاحها لان</span>
                </button>

                {rightNavItems.map(item => {
                    const isActive = pathname === item.href || (item.href === '/profile' && pathname.startsWith('/profile'));
                    const label = navTranslations[item.key as keyof typeof navTranslations][currentLanguage];
                    const hasNotification = item.key === 'inbox'; // Example logic
                    return (
                        <Link key={item.key} href={item.href} className="relative flex flex-col items-center justify-center w-16 h-full text-white group">
                            <item.icon className={cn("h-6 w-6 drop-shadow-md transition-transform", isActive ? "scale-110" : "text-gray-300 group-hover:scale-110")} />
                            <span className={cn("text-[10px] mt-1 drop-shadow-md transition-colors", isActive ? "font-bold" : "text-gray-300 group-hover:text-white")}>
                                {label}
                            </span>
                             {hasNotification && (
                                <div className="absolute top-1.5 right-4 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-black">
                                    8
                                </div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
