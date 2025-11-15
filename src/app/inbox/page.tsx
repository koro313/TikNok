
"use client";

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { mockNotifications } from '@/data/mockNotifications';
import type { Notification } from '@/lib/types';
import { NotificationItem } from '@/components/notifications/NotificationItem';
import { Button } from '@/components/ui/button';
import { BellRing, Settings, Inbox as InboxIconLucide, ArrowLeft } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

// For now, let's hardcode the language. This would typically come from user preference or detection.
const currentLanguage: 'ar' | 'en' = 'ar';

const inboxTranslations = {
  pageTitle: { en: "Inbox", ar: "الوارد" },
  notifications: { en: "Notifications", ar: "الإشعارات" },
  noNotifications: { en: "No notifications yet.", ar: "لا توجد إشعارات حتى الآن." },
  allCaughtUp: { en: "You're all caught up!", ar: "أنت على اطلاع دائم!" },
  settings: { en: "Settings", ar: "الإعدادات" },
  settingsPlaceholder: { en: "Notification settings will be here.", ar: "إعدادات الإشعارات ستكون هنا." },
  backToHome: { en: "Back to Home", ar: "العودة إلى الرئيسية" },
  markAllAsRead: { en: "Mark all as read", ar: "تحديد الكل كمقروء" },
  allMarkedAsRead: { en: "All notifications marked as read.", ar: "تم تحديد جميع الإشعارات كمقروءة." },
};

export default function InboxPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const { toast } = useToast();

  const handleMarkAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    toast({
        title: inboxTranslations.allMarkedAsRead[currentLanguage],
        duration: 2000,
    });
  }, [toast]);
  
  const handleSettingsClick = useCallback(() => {
    setTimeout(() => {
      toast({ 
        title: inboxTranslations.settings[currentLanguage], 
        description: inboxTranslations.settingsPlaceholder[currentLanguage]
      });
    }, 0);
  }, [toast]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-primary hover:text-primary/80" aria-label={inboxTranslations.backToHome[currentLanguage]}>
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-xl font-headline text-primary flex items-center gap-2">
              <InboxIconLucide className="h-6 w-6" />
              {inboxTranslations.pageTitle[currentLanguage]}
              {unreadCount > 0 && (
                 <span className="text-xs bg-accent text-accent-foreground font-bold px-2 py-0.5 rounded-full animate-pulse">
                    {unreadCount}
                 </span>
              )}
            </h1>
          </div>
          <Button variant="ghost" size="icon" onClick={handleSettingsClick}>
            <Settings className="h-5 w-5" />
            <span className="sr-only">{inboxTranslations.settings[currentLanguage]}</span>
          </Button>
        </div>
      </header>

      <main className="flex-1 container mx-auto py-1 max-w-2xl"> {/* Reduced py and max-width for a tighter list */}
          <div className="py-2 px-4 flex justify-end">
              <Button variant="outline" size="sm" onClick={handleMarkAllAsRead} disabled={unreadCount === 0}>
                  {inboxTranslations.markAllAsRead[currentLanguage]} ({unreadCount})
              </Button>
          </div>
          {notifications.length > 0 ? (
            <div className="border border-border rounded-lg shadow-sm overflow-hidden">
              {notifications.map((notification) => (
                <NotificationItem key={notification.id} notification={notification} currentLanguage={currentLanguage} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              <BellRing className="mx-auto h-16 w-16 mb-6 text-primary" />
              <p className="text-xl font-semibold">{inboxTranslations.noNotifications[currentLanguage]}</p>
              <p className="mt-2">{inboxTranslations.allCaughtUp[currentLanguage]}</p>
              <Button variant="link" asChild className="mt-6 text-primary">
                <Link href="/">{inboxTranslations.backToHome[currentLanguage]}</Link>
              </Button>
            </div>
          )}
      </main>
    </div>
  );
}
