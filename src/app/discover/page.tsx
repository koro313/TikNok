
"use client";

import { Search, Flame, TrendingUp, Music2, Users, Video as VideoIcon } from 'lucide-react';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

const trendingTopics = [
  { id: 1, name: '#العراق_ينتصر', posts: '1.2M views', isHot: true },
  { id: 2, name: '#TikNok_Challenge', posts: '890K views', isHot: true },
  { id: 3, name: '#فن_رقمي', posts: '210K views', isHot: false },
  { id: 4, name: '#طبخ_عراقي', posts: '770K views', isHot: false },
  { id: 5, name: '#ترند_الساعة', posts: '2.5M views', isHot: true },
];

const creatorsToFollow = [
  { id: 1, name: 'احمد_البشير', username: 'basheer_official', avatar: 'https://picsum.photos/seed/cre1/80/80' },
  { id: 2, name: 'شهد_الشمري', username: 'shahad_fan', avatar: 'https://picsum.photos/seed/cre2/80/80' },
  { id: 3, name: 'علي_جاسم', username: 'ali_j_music', avatar: 'https://picsum.photos/seed/cre3/80/80' },
];

const suggestedVideos = [
  { id: 'v1', hint: 'city landscape' },
  { id: 'v2', hint: 'nature forest' },
  { id: 'v3', hint: 'tech setup' },
  { id: 'v4', hint: 'abstract art' },
  { id: 'v5', hint: 'food pizza' },
  { id: 'v6', hint: 'animal cute' },
  { id: 'v7', hint: 'sports basketball' },
  { id: 'v8', hint: 'fashion modern' },
  { id: 'v9', hint: 'car race' },
];

export default function DiscoverPage() {
  return (
    <div className="bg-background min-h-screen text-foreground" dir="rtl">
      <main className="max-w-md mx-auto pb-20">
        {/* Sticky Search Header */}
        <div className="p-4 sticky top-0 bg-background/95 backdrop-blur-md z-20 border-b border-border/50">
            <div className="relative">
                <Input type="text" placeholder="ابحث عن مبدعين، فيديوهات، أو أصوات..." className="pr-10 h-11 rounded-full bg-muted border-none focus-visible:ring-primary" />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>
        </div>

        {/* Trending Section */}
        <section className="p-4">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <Flame className="w-5 h-5 text-accent fill-current" />
                    المواضيع الرائجة الآن
                </h2>
                <Button variant="link" size="sm" className="text-primary p-0">عرض الكل</Button>
            </div>
            
            <div className="space-y-2">
            {trendingTopics.map(topic => (
                <Card key={topic.id} className="bg-card/50 border-border/40 hover:bg-muted/30 transition-colors cursor-pointer group">
                    <CardContent className="p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg",
                                topic.isHot ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"
                            )}>
                                {topic.id}
                            </div>
                            <div>
                                <p className="font-bold text-primary group-hover:text-accent transition-colors">{topic.name}</p>
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" />
                                    {topic.posts}
                                </p>
                            </div>
                        </div>
                        {topic.isHot && <Badge variant="secondary" className="bg-accent/20 text-accent border-none text-[10px]">HOT</Badge>}
                    </CardContent>
                </Card>
            ))}
            </div>
        </section>

        {/* Popular Creators */}
        <section className="p-4 border-t border-border/30 mt-2">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                مبدعون قد تهمك متابعتهم
            </h2>
            <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex gap-4 pb-4">
                    {creatorsToFollow.map(creator => (
                        <div key={creator.id} className="flex flex-col items-center gap-2 w-24">
                            <div className="relative">
                                <Image src={creator.avatar} alt={creator.name} width={70} height={70} className="rounded-full border-2 border-primary p-0.5" />
                                <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1 border-2 border-background">
                                    <PlusCircle className="w-3 h-3 text-white" />
                                </div>
                            </div>
                            <p className="text-xs font-bold truncate w-full text-center">@{creator.username}</p>
                        </div>
                    ))}
                </div>
                <ScrollBar orientation="horizontal" className="h-1" />
            </ScrollArea>
        </section>

        {/* Video Grid */}
        <section className="p-4 border-t border-border/30 mt-2">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <VideoIcon className="w-5 h-5 text-accent" />
                فيديوهات مقترحة
            </h2>
            <div className="grid grid-cols-3 gap-1">
                {suggestedVideos.map((video, index) => (
                    <div key={video.id} className="relative aspect-[9/16] group cursor-pointer overflow-hidden rounded-sm">
                        <Image src={`https://picsum.photos/seed/discover${index}/200/355`} alt={video.hint} data-ai-hint={video.hint} fill className="object-cover transition-transform group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                        <div className="absolute bottom-1 right-1 flex items-center gap-1 text-white text-[10px] font-bold drop-shadow">
                            <TrendingUp className="w-3 h-3" />
                            {Math.floor(Math.random() * 50 + 10)}K
                        </div>
                    </div>
                ))}
            </div>
        </section>
      </main>
      <BottomNavBar />
    </div>
  );
}

function PlusCircle(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12h8" />
            <path d="M12 8v8" />
        </svg>
    )
}
