"use client";

import React, { useState, useEffect, useCallback, KeyboardEvent } from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { mockUsers } from '@/data/mockUsers';
import { mockVideos } from '@/data/mockVideos';
import type { User } from '@/lib/types';
import type { Video as VideoType } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// For now, let's hardcode the language. This would typically come from user preference or detection.
const currentLanguage: 'ar' | 'en' = 'ar';

interface SearchDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const searchTranslations = {
  dialogTitle: { en: "Search", ar: "بحث" },
  dialogDescription: { en: "Find users, videos, and more. Advanced filtering will be applied automatically based on your search.", ar: "ابحث عن المستخدمين والفيديوهات والمزيد. سيتم تطبيق التصفية المتقدمة تلقائيًا بناءً على بحثك." },
  searchInputPlaceholder: { en: "Search", ar: "ابحث" },
  usersSectionTitle: { en: "Users", ar: "المستخدمون" },
  contentSectionTitle: { en: "Content", ar: "المحتوى" },
  noResults: { en: "No results found matching your criteria.", ar: "لم يتم العثور على نتائج تطابق بحثك." },
  closeButton: { en: "Close", ar: "إغلاق" },
  viewProfile: { en: "View Profile", ar: "عرض الملف الشخصي" },
  watchVideo: { en: "Watch Video", ar: "مشاهدة الفيديو" },
  searchButtonLabel: { en: "Perform Search", ar: "تنفيذ البحث" },
};

export function SearchDialog({ isOpen, onOpenChange }: SearchDialogProps) {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [userResults, setUserResults] = useState<User[]>([]);
  const [videoResults, setVideoResults] = useState<VideoType[]>([]);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const performSearch = useCallback(() => {
    if (!searchTerm.trim()) {
      setUserResults([]);
      setVideoResults([]);
      setSearchPerformed(false);
      return;
    }
    setSearchPerformed(true);
    const lowerSearchTerm = searchTerm.toLowerCase();

    const filteredUsers = Object.values(mockUsers).filter(user =>
      user.name.toLowerCase().includes(lowerSearchTerm) ||
      (user.username && user.username.toLowerCase().includes(lowerSearchTerm))
    );
    setUserResults(filteredUsers);

    const filteredVideos = mockVideos.filter(video =>
        video.caption.toLowerCase().includes(lowerSearchTerm) ||
        video.user.name.toLowerCase().includes(lowerSearchTerm) ||
        (video.user.username && video.user.username.toLowerCase().includes(lowerSearchTerm))
    );
    setVideoResults(filteredVideos);
  }, [searchTerm]);

  const handleSearchKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      performSearch();
    }
  }, [performSearch]);

  const resetSearch = useCallback(() => {
    setSearchTerm('');
    setUserResults([]);
    setVideoResults([]);
    setSearchPerformed(false);
  }, []);

  const handleOpenChangeInternal = useCallback((open: boolean) => {
    if (!open) {
      resetSearch();
    }
    onOpenChange(open);
  }, [onOpenChange, resetSearch]);

  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
      setUserResults([]);
      setVideoResults([]);
      setSearchPerformed(false);
      return;
    }

    if (!searchTerm.trim() && !searchPerformed) {
      setUserResults([]);
      setVideoResults([]);
      setSearchPerformed(false);
      return;
    }

    if (searchTerm.trim()){
        const handler = setTimeout(() => {
        performSearch();
        }, 500);

        return () => {
        clearTimeout(handler);
        };
    }
  }, [searchTerm, isOpen, performSearch, searchPerformed]);

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChangeInternal}>
      <DialogContent
        className={cn(
            "sm:max-w-lg p-4 sm:p-6 bg-transparent backdrop-blur-md text-foreground border-0 shadow-none rounded-none",
            "focus:outline-none"
        )}
        dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{searchTranslations.dialogTitle[currentLanguage]}</DialogTitle>
          <DialogDescription>{searchTranslations.dialogDescription[currentLanguage]}</DialogDescription>
        </DialogHeader>
        <div className="py-2 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={searchTranslations.searchInputPlaceholder[currentLanguage]}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className={cn(
                "w-full h-10 rounded-md border border-input bg-background/70 pl-9 rtl:pl-3 rtl:pr-9 py-2",
                "text-sm placeholder:text-muted-foreground/80",
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-transparent"
              )}
              aria-label={searchTranslations.searchInputPlaceholder[currentLanguage]}
            />
          </div>

          <ScrollArea className="h-[280px] p-1 bg-transparent rounded-none border-0">
            {(searchPerformed && searchTerm.trim()) && userResults.length === 0 && videoResults.length === 0 && (
              <p className="text-center text-muted-foreground py-8 text-sm">{searchTranslations.noResults[currentLanguage]}</p>
            )}
            {userResults.length > 0 && (
              <div className="mb-3">
                <h3 className="text-base font-semibold text-primary px-2 py-1 mb-1.5">
                  {searchTranslations.usersSectionTitle[currentLanguage]}
                </h3>
                <div className="space-y-1 px-1">
                  {userResults.map(user => (
                     <button
                        key={user.id}
                        onClick={() => toast({ title: `${searchTranslations.viewProfile[currentLanguage]}: ${user.name} (Placeholder)` })}
                        className="w-full text-left p-1.5 hover:bg-muted/40 rounded-md transition-colors"
                      >
                        <p className="text-sm font-semibold text-primary">{user.name}</p>
                        {user.username && <p className="text-xs text-muted-foreground">@{user.username}</p>}
                      </button>
                  ))}
                </div>
              </div>
            )}

            {videoResults.length > 0 && (
              <div>
                <h3 className="text-base font-semibold text-primary px-2 py-1 mb-1.5">
                  {searchTranslations.contentSectionTitle[currentLanguage]}
                </h3>
                <div className="space-y-1 p-1">
                  {videoResults.map(video => (
                    <button
                      key={video.id}
                      onClick={() => toast({ title: `${searchTranslations.watchVideo[currentLanguage]}: ${video.caption.substring(0,20)}... (Placeholder)` })}
                      className="w-full text-left p-1.5 hover:bg-muted/40 rounded-md transition-colors"
                    >
                      <p className="text-sm font-medium text-foreground truncate">{video.caption}</p>
                      {video.user.username && <p className="text-xs text-muted-foreground">by @{video.user.username}</p>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </ScrollArea>
        </div>

        <DialogFooter className="mt-1.5 pt-3 border-t-0">
          <Button variant="outline" onClick={() => handleOpenChangeInternal(false)} className="h-9 text-xs px-3 bg-background/70 hover:bg-muted/50 border-border/70">
            {searchTranslations.closeButton[currentLanguage]}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
