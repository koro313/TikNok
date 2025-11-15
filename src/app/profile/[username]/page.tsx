import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Grid3x3, Heart, Lock, UserPlus, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import { BottomNavBar } from '@/components/bottom-nav-bar';

const userVideos = [
  { id: 'v1', hint: 'dance street' },
  { id: 'v2', hint: 'travel mountains' },
  { id: 'v3', hint: 'food cake' },
  { id: 'v4', hint: 'fashion style' },
  { id: 'v5', hint: 'comedy skit' },
  { id: 'v6', hint: 'art painting' },
  { id: 'v7', hint: 'gym workout' },
  { id: 'v8', hint: 'pet dog' },
  { id: 'v9', hint: 'nature beach' },
];

export default function ProfilePage({ params }: { params: { username: string } }) {
  const isCurrentUser = params.username === 'me';
  
  return (
    <div className="bg-background min-h-screen">
      <main className="max-w-md mx-auto pb-20">
        <div className="p-4 flex flex-col items-center pt-8">
            <Avatar className="w-24 h-24 border-4 border-primary shadow-lg mb-4">
                <AvatarImage src={`https://picsum.photos/seed/${params.username}/128/128`} alt={`@${params.username}`} />
                <AvatarFallback>{params.username.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <h1 className="text-xl font-bold text-foreground">@{params.username}</h1>
            
            <div className="flex gap-8 my-6 text-center">
                <div>
                    <p className="font-bold text-lg">189</p>
                    <p className="text-sm text-muted-foreground">Following</p>
                </div>
                 <div>
                    <p className="font-bold text-lg">1.2M</p>
                    <p className="text-sm text-muted-foreground">Followers</p>
                </div>
                 <div>
                    <p className="font-bold text-lg">25.4M</p>
                    <p className="text-sm text-muted-foreground">Likes</p>
                </div>
            </div>
            
            {isCurrentUser ? (
                <Button variant="outline">Edit profile</Button>
            ) : (
                <div className="flex gap-2">
                    <Button className="bg-accent hover:bg-accent/90"><UserPlus className="mr-2 h-4 w-4"/>Follow</Button>
                    <Button variant="outline"><MessageSquare className="mr-2 h-4 w-4"/>Message</Button>
                </div>
            )}
            <p className="text-center text-sm text-muted-foreground mt-4 w-3/4">The official account for AI-powered app design. ✨ Building the future, one component at a time.</p>
        </div>

        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50 rounded-none">
            <TabsTrigger value="videos"><Grid3x3 className="w-5 h-5"/></TabsTrigger>
            <TabsTrigger value="liked"><Heart className="w-5 h-5"/></TabsTrigger>
            <TabsTrigger value="private"><Lock className="w-5 h-5"/></TabsTrigger>
          </TabsList>
          <TabsContent value="videos" className="mt-0.5">
            <div className="grid grid-cols-3 gap-0.5">
              {userVideos.map((video, index) => (
                <div key={video.id} className="relative aspect-[9/16]">
                  <Image src={`https://picsum.photos/seed/profile${index}/200/355`} alt={video.hint} data-ai-hint={video.hint} fill className="object-cover" />
                </div>
              ))}
            </div>
          </TabsContent>
           <TabsContent value="liked" className="mt-4 text-center text-muted-foreground p-8">
             <Heart className="mx-auto w-12 h-12 text-muted-foreground/50 mb-4" />
             <h3 className="font-bold">Liked Videos</h3>
             <p className="text-sm">Only you can see which videos you've liked.</p>
          </TabsContent>
          <TabsContent value="private" className="mt-4 text-center text-muted-foreground p-8">
             <Lock className="mx-auto w-12 h-12 text-muted-foreground/50 mb-4" />
             <h3 className="font-bold">Private Videos</h3>
             <p className="text-sm">Your private videos will appear here.</p>
          </TabsContent>
        </Tabs>

      </main>
      <BottomNavBar />
    </div>
  );
}
