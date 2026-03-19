
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, RadioTower, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { mockUsers } from '@/data/mockUsers';

type HeaderProps = {
  onLiveClick?: () => void;
  onSearchClick?: () => void;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
};

const currentLanguage: 'ar' | 'en' = 'ar';

const headerTranslations = {
    following: { en: "Following", ar: "أتابعه" },
    forYou: { en: "For You", ar: "لك" },
    explore: { en: "Explore", ar: "استكشف" },
    trending: { en: "Trending", ar: "ترند" },
    liveRequirementTitle: { en: "Requirement not met", ar: "لم يتم استيفاء المتطلبات" },
    liveRequirementDesc: { en: "You need at least 1000 followers to go LIVE.", ar: "أنت بحاجة إلى 1000 متابع على الأقل لبدء بث مباشر." },
};

export function Header({ onLiveClick, onSearchClick, activeTab: externalActiveTab, onTabChange }: HeaderProps) {
  const [internalActiveTab, setInternalActiveTab] = useState('forYou');
  const activeTab = externalActiveTab || internalActiveTab;
  const { toast } = useToast();

  const handleTabClick = (tab: string) => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalActiveTab(tab);
    }
  };

  const handleLiveButtonClick = () => {
    const currentUser = mockUsers.user1;
    if (currentUser.followers && currentUser.followers >= 1000) {
      if (onLiveClick) {
        onLiveClick();
      }
    } else {
      toast({
        variant: "destructive",
        title: headerTranslations.liveRequirementTitle[currentLanguage],
        description: headerTranslations.liveRequirementDesc[currentLanguage],
      });
    }
  };

  return (
    <header className="absolute top-0 z-50 w-full">
      <div className="container relative flex h-16 max-w-screen-2xl items-center justify-between p-4 sm:px-6 lg:px-8 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)]">
        
        <div className="flex items-center justify-start flex-1">
            <Button
                onClick={handleLiveButtonClick}
                variant="ghost"
                size="sm"
                aria-label="View live broadcasts"
                className="h-8 px-2 text-sm font-bold hover:bg-white/10"
            >
                LIVE
                <RadioTower className="ml-1.5 h-4 w-4" />
            </Button>
        </div>

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-4 sm:gap-6 text-sm sm:text-base font-bold">
            <button 
              onClick={() => handleTabClick('trending')} 
              className={cn("transition-all flex items-center gap-1", activeTab === 'trending' ? 'text-accent scale-110' : 'text-white/70 hover:text-white')}
            >
              {activeTab === 'trending' && <Flame className="h-4 w-4 fill-current animate-pulse" />}
              {headerTranslations.trending[currentLanguage]}
            </button>
            <button 
              onClick={() => handleTabClick('following')} 
              className={cn("transition-colors", activeTab === 'following' ? 'text-white' : 'text-white/70 hover:text-white')}
            >
              {headerTranslations.following[currentLanguage]}
            </button>
            <div className="relative">
              <button 
                onClick={() => handleTabClick('forYou')} 
                className={cn("transition-colors", activeTab === 'forYou' ? 'text-white' : 'text-white/70 hover:text-white')}
              >
                {headerTranslations.forYou[currentLanguage]}
              </button>
              {activeTab === 'forYou' && <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-white rounded-full"></div>}
            </div>
        </div>
        
        <div className="flex flex-1 items-center justify-end">
            <Button
                onClick={onSearchClick}
                variant="ghost"
                size="icon"
                aria-label="Open search dialog"
                className="h-9 w-9 hover:bg-white/10"
            >
                <Search className="h-5 w-5" />
            </Button>
        </div>


      </div>
    </header>
  );
}
