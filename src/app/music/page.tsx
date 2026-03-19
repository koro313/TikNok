
"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Search, Music2, Play, Plus, Star, TrendingUp, Filter, Disc3, Headphones, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { musicCategories, mockTracks } from '@/data/mockMusic';
import { formatCount } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const currentLanguage: 'ar' | 'en' = 'ar';

const t = {
  ar: {
    pageTitle: "مكتبة الموسيقى",
    searchPlaceholder: "ابحث عن أغاني، فنانين، أو ألبومات...",
    categories: "التصنيفات",
    trending: "الموسيقى الرائجة",
    topTracks: "أفضل المقاطع",
    useSound: "استخدام الصوت",
    discoverMore: "اكتشف المزيد",
    favorites: "المفضلة",
    featured: "مميز",
    addedToFav: "تمت الإضافة للمفضلة",
    usingSound: "جاري تحميل الصوت للاستخدام...",
  },
  en: {
    pageTitle: "Music Library",
    searchPlaceholder: "Search for songs, artists, or albums...",
    categories: "Categories",
    trending: "Trending Music",
    topTracks: "Top Tracks",
    useSound: "Use Sound",
    discoverMore: "Discover More",
    favorites: "Favorites",
    featured: "Featured",
    addedToFav: "Added to favorites",
    usingSound: "Loading sound for use...",
  }
};

const translations = t[currentLanguage];

export default function MusicLibraryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const { toast } = useToast();

  const filteredTracks = useMemo(() => {
    return mockTracks.filter(track => {
      const matchesSearch = track.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            track.artist.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || track.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const handleUseSound = (trackTitle: string) => {
    toast({
      title: translations.usingSound,
      description: trackTitle,
    });
  };

  const handleToggleFavorite = (trackTitle: string) => {
    toast({
      title: translations.addedToFav,
      description: trackTitle,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/profile/me">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-6 w-6" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Headphones className="h-6 w-6 text-primary" />
              {translations.pageTitle}
            </h1>
          </div>
        </div>
        {/* Search Bar */}
        <div className="px-4 pb-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder={translations.searchPlaceholder} 
              className="pr-10 bg-muted/50 border-none rounded-full h-11 focus-visible:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto py-6 px-4 space-y-8">
        {/* Categories Horizontal Scroll */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              {translations.categories}
            </h2>
          </div>
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2 pb-4">
              {musicCategories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={activeCategory === cat.id ? 'default' : 'outline'}
                  size="sm"
                  className="rounded-full gap-2 px-4 h-9"
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.emoji}</span>
                  {cat.name[currentLanguage]}
                </Button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </section>

        {/* Featured / Trending Section */}
        {!searchTerm && activeCategory === 'all' && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              {translations.trending}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockTracks.slice(0, 2).map((track) => (
                <Card key={track.id} className="bg-card/50 border-border/40 overflow-hidden hover:bg-muted/30 transition-colors group">
                  <CardContent className="p-0 flex items-center h-24">
                    <div className="relative h-full aspect-square flex-shrink-0">
                      <Image src={track.coverUrl} alt={track.title} fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="h-8 w-8 text-white fill-current" />
                      </div>
                    </div>
                    <div className="flex-1 px-4 flex justify-between items-center">
                      <div>
                        <p className="font-bold text-primary truncate max-w-[150px]">{track.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-[10px] h-4">{formatCount(track.plays)} plays</Badge>
                        </div>
                      </div>
                      <Button size="sm" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => handleUseSound(track.title)}>
                        <Plus className="h-4 w-4 ml-1" /> {translations.useSound}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Main Music List */}
        <section className="space-y-4 pb-20">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Disc3 className="h-5 w-5 text-primary animate-spin-slow" />
            {translations.topTracks}
          </h2>
          <div className="space-y-2">
            {filteredTracks.map((track) => (
              <div key={track.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group border border-transparent hover:border-border/50">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="relative h-14 w-14 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={track.coverUrl} alt={track.title} fill className="object-cover" />
                    <button className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="h-6 w-6 text-white fill-current" />
                    </button>
                  </div>
                  <div className="flex-1 min-w-0 text-right rtl:text-right">
                    <p className="font-bold text-sm truncate">{track.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                    <p className="text-[10px] text-primary/70 mt-0.5">{track.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hover:text-red-500" onClick={() => handleToggleFavorite(track.title)}>
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full h-8 px-3 text-xs border-primary text-primary hover:bg-primary/10" onClick={() => handleUseSound(track.title)}>
                    {translations.useSound}
                  </Button>
                </div>
              </div>
            ))}
            {filteredTracks.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <Music2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>لم يتم العثور على موسيقى تطابق بحثك</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
