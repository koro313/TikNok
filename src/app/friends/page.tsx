
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { mockFriendActivities } from '@/data/mockFriendActivities';
import type { FriendActivity } from '@/lib/types';
import { FriendActivityItem } from '@/components/friends/FriendActivityItem';
import { Button } from '@/components/ui/button';
import { Users, ArrowLeft } from 'lucide-react'; // Users icon for "Friends"

// For now, let's hardcode the language. This would typically come from user preference or detection.
const currentLanguage: 'ar' | 'en' = 'ar';

const friendsPageTranslations = {
  pageTitle: { en: "Friends Activity", ar: "نشاط الأصدقاء" },
  noActivity: { en: "No activity from your friends yet.", ar: "لا يوجد نشاط من أصدقائك حتى الآن." },
  whatsNew: { en: "See what your friends are up to!", ar: "شاهد آخر مستجدات أصدقائك!" },
  backToHome: { en: "Back to Home", ar: "العودة إلى الرئيسية" },
};

export default function FriendsPage() {
  const [activities, setActivities] = useState<FriendActivity[]>([]);

  // Defer setting activities to the client-side to avoid hydration issues with dates
  useEffect(() => {
    setActivities(mockFriendActivities);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-primary hover:text-primary/80" aria-label={friendsPageTranslations.backToHome[currentLanguage]}>
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-xl font-headline text-primary flex items-center gap-2">
              <Users className="h-6 w-6" /> {/* Users icon */}
              {friendsPageTranslations.pageTitle[currentLanguage]}
            </h1>
          </div>
          {/* Placeholder for any header actions like settings, filter, etc. */}
        </div>
      </header>

      <main className="flex-1 container mx-auto py-1 max-w-2xl">
        {activities.length > 0 ? (
          <div className="border border-border rounded-lg shadow-sm overflow-hidden mt-4">
            {activities.map((activity) => (
              <FriendActivityItem key={activity.id} activity={activity} currentLanguage={currentLanguage} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            <Users className="mx-auto h-16 w-16 mb-6 text-primary" />
            <p className="text-xl font-semibold">{friendsPageTranslations.noActivity[currentLanguage]}</p>
            <p className="mt-2">{friendsPageTranslations.whatsNew[currentLanguage]}</p>
            <Button variant="link" asChild className="mt-6 text-primary">
              <Link href="/">{friendsPageTranslations.backToHome[currentLanguage]}</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
