
"use client";

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Search, Music2, Play, Pause, Plus, Star, TrendingUp, Filter, Disc3, Headphones, Heart, Globe2, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { musicCategories, mockTracks } from '@/data/mockMusic';
import { formatCount } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const currentLanguage: 'ar' | 'en' = 'ar';

const t = {
  ar: {
    pageTitle: "مكتبة الموسيقى الضخمة",
    searchPlaceholder: "ابحث في مئات الآلاف من الأغاني والأصوات...",
    categories: "اكتشف حسب الفئة",
    trending: "الموسيقى الرائجة عالمياً",
    topTracks: "أفضل المقاطع المختارة لك",
    useSound: "استخدام",
    discoverMore: "اكتشف المزيد",
    favorites: "المفضلة",
    featured: "مميز",
    addedToFav: "تمت الإضافة للمفضلة",
    usingSound: "جاري تحميل الصوت للاستخدام...",
    allMusic: "كل الموسيقى",
    playing: "جاري التشغيل...",
    paused: "تم الإيقاف المؤقت",
  },
  en: {
    pageTitle: "Huge Music Library",
    searchPlaceholder: "Search hundreds of thousands of songs...",
    categories: "Discover by Category",
    trending: "Global Trending Music",
    topTracks: "Top Tracks For You",
    useSound: "Use",
    discoverMore: "Discover More",
    favorites: "Favorites",
    featured: "Featured",
    addedToFav: "Added to favorites",
    usingSound: "Loading sound for use...",
    allMusic: "All Music",
    playing: "Playing...",
    paused: "Paused",
  }
};

const translations = t[currentLanguage];

// Using a reliable sample MP3 for demonstration
const SAMPLE_AUDIO_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export default function MusicLibraryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.onended = () => {
      setIsPlaying(false);
      setPlayingTrackId(null);
    };

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const filteredTracks = useMemo(() => {
    return mockTracks.filter(track => {
      const matchesSearch = track.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            track.artist.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || track.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const togglePlay = (trackId: string) => {
    if (!audioRef.current) return;

    if (playingTrackId === trackId) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    } else {
      audioRef.current.src = SAMPLE_AUDIO_URL; // In real app, use track.audioUrl
      audioRef.current.play().catch(console.error);
      setPlayingTrackId(trackId);
      setIsPlaying(true);
      
      const track = mockTracks.find(t => t.id === trackId);
      if (track) {
        toast({
          title: translations.playing,
          description: track.title,
          duration: 2000,
        });
      }
    }
  };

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
              <Globe2 className="h-6 w-6 text-primary animate-pulse" />
              {translations.pageTitle}
            </h1>
          </div>
          {playingTrackId && (
            <div className="flex items-center gap-2 text-primary animate-pulse">
              <Volume2 className="h-4 w-4" />
              <span className="text-[10px] font-bold">On Air</span>
            </div>
          )}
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
                  <span className="text-base">{cat.emoji}</span>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockTracks.slice(0, 6).map((track) => (
                <Card 
                  key={track.id} 
                  className={cn(
                    "bg-card/50 border-border/40 overflow-hidden hover:bg-muted/30 transition-colors group cursor-pointer",
                    playingTrackId === track.id && "border-primary bg-primary/5"
                  )}
                  onClick={() => togglePlay(track.id)}
                >
                  <CardContent className="p-0 flex items-center h-20">
                    <div className="relative h-full aspect-square flex-shrink-0">
                      <Image src={track.coverUrl} alt={track.title} fill className="object-cover" />
                      <div className={cn(
                        "absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity",
                        playingTrackId === track.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      )}>
                        {playingTrackId === track.id && isPlaying ? (
                          <Pause className="h-6 w-6 text-white fill-current" />
                        ) : (
                          <Play className="h-6 w-6 text-white fill-current" />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 px-3 flex justify-between items-center min-w-0">
                      <div className="min-w-0 flex-1">
                        <p className={cn("font-bold text-sm truncate", playingTrackId === track.id ? "text-primary" : "text-foreground")}>{track.title}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{track.artist}</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="rounded-full h-7 px-3 text-[10px] border-primary text-primary hover:bg-primary/10" 
                        onClick={(e) => { e.stopPropagation(); handleUseSound(track.title); }}
                      >
                        {translations.useSound}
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
          <div className="grid grid-cols-1 gap-2">
            {filteredTracks.map((track) => (
              <div 
                key={track.id} 
                className={cn(
                  "flex items-center justify-between p-2 rounded-xl hover:bg-muted/50 transition-colors group border border-transparent hover:border-border/50 cursor-pointer",
                  playingTrackId === track.id && "bg-primary/5 border-primary/20"
                )}
                onClick={() => togglePlay(track.id)}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="relative h-12 w-12 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={track.coverUrl} alt={track.title} fill className="object-cover" />
                    <div className={cn(
                      "absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity",
                      playingTrackId === track.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    )}>
                      {playingTrackId === track.id && isPlaying ? (
                        <Pause className="h-5 w-5 text-white fill-current" />
                      ) : (
                        <Play className="h-5 w-5 text-white fill-current" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 text-right rtl:text-right">
                    <p className={cn("font-bold text-xs truncate", playingTrackId === track.id && "text-primary")}>{track.title}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{track.artist}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[9px] text-primary/70">{track.duration}</span>
                      <span className="text-[9px] text-muted-foreground">• {formatCount(track.plays)} plays</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 rounded-full text-muted-foreground hover:text-red-500" 
                    onClick={(e) => { e.stopPropagation(); handleToggleFavorite(track.title); }}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="rounded-full h-7 px-3 text-[10px] bg-primary/10 text-primary hover:bg-primary/20" 
                    onClick={(e) => { e.stopPropagation(); handleUseSound(track.title); }}
                  >
                    {translations.useSound}
                  </Button>
                </div>
              </div>
            ))}
            {filteredTracks.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <Music2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>لم يتم العثور على موسيقى تطابق بحثك في الملايين من مساراتنا</p>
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
