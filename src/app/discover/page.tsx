import { Search } from 'lucide-react';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const trendingTopics = [
  { id: 1, name: '#NextJS', posts: '125K posts' },
  { id: 2, name: '#WebApp', posts: '89K posts' },
  { id: 3, name: '#UIUX', posts: '210K posts' },
  { id: 4, name: '#CodingLife', posts: '77K posts' },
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
    <div className="bg-background min-h-screen">
      <main className="max-w-md mx-auto pb-20">
        <div className="p-4 sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b">
            <div className="relative">
                <Input type="text" placeholder="Search accounts, videos..." className="pl-10 h-11 rounded-full bg-muted border-none" />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>
        </div>

        <section className="p-4">
            <h2 className="text-lg font-bold text-foreground mb-4">Trending Topics</h2>
            <div className="space-y-3">
            {trendingTopics.map(topic => (
                <Card key={topic.id} className="bg-card hover:bg-muted/50 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="font-bold text-primary">{topic.name}</p>
                            <p className="text-sm text-muted-foreground">{topic.posts}</p>
                        </div>
                        <Button variant="outline" size="sm">View</Button>
                    </CardContent>
                </Card>
            ))}
            </div>
        </section>

        <section className="p-4">
            <h2 className="text-lg font-bold text-foreground mb-4">For You</h2>
            <div className="grid grid-cols-3 gap-1">
                {suggestedVideos.map((video, index) => (
                    <div key={video.id} className="relative aspect-[9/16]">
                        <Image src={`https://picsum.photos/seed/discover${index}/200/355`} alt={video.hint} data-ai-hint={video.hint} fill className="object-cover rounded-sm" />
                    </div>
                ))}
            </div>
        </section>
      </main>
      <BottomNavBar />
    </div>
  );
}
