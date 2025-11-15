import { Clapperboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import Link from 'next/link';

const followedCreators = [
  { name: 'dev_designer', avatarSeed: 'user1', latestVideo: 'CSS Tricks in 2024' },
  { name: 'foodie_queen', avatarSeed: 'user2', latestVideo: '10-Minute Meals' },
  { name: 'cat_memes_daily', avatarSeed: 'user3', latestVideo: 'Funniest Cat Moments #32' },
  { name: 'gamer_god', avatarSeed: 'user4', latestVideo: 'New Game Playthrough' },
];

export default function SubscriptionsPage() {
  return (
    <div className="bg-background min-h-screen">
      <main className="max-w-md mx-auto pb-20">
        <div className="p-4 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Clapperboard className="text-primary w-7 h-7" />
            Subscriptions
          </h1>
          <p className="text-muted-foreground">Latest videos from creators you follow.</p>
        </div>

        <div className="p-4 space-y-4">
          {followedCreators.length > 0 ? (
            followedCreators.map(creator => (
              <Card key={creator.name} className="overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`https://picsum.photos/seed/${creator.avatarSeed}/40/40`} />
                      <AvatarFallback>{creator.name.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-base font-medium">@{creator.name}</CardTitle>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/profile/${creator.name}`}>View</Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Latest: <span className="font-semibold text-foreground">{creator.latestVideo}</span>
                  </p>
                   <div className="mt-3 aspect-video relative rounded-lg overflow-hidden group">
                    <Image src={`https://picsum.photos/seed/${creator.avatarSeed}v/400/225`} alt={`Thumbnail for ${creator.latestVideo}`} fill className="object-cover transition-transform group-hover:scale-105" data-ai-hint="video thumbnail" />
                    <div className="absolute inset-0 bg-black/20"></div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-24">
              <Clapperboard className="mx-auto w-16 h-16 text-muted-foreground/50 mb-4" />
              <h2 className="text-xl font-semibold">No Subscriptions Yet</h2>
              <p className="text-muted-foreground mt-2">Follow creators to see their latest videos here.</p>
              <Button asChild className="mt-4">
                <Link href="/discover">Discover Creators</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <BottomNavBar />
    </div>
  );
}
