import { VideoCard } from '@/components/video-card';
import { BottomNavBar } from '@/components/bottom-nav-bar';

const videos = [
  {
    id: '1',
    user: {
      name: 'dev_designer',
      avatarUrl: 'https://picsum.photos/seed/user1/48/48',
    },
    caption: 'Building a TikTok clone with Next.js and Tailwind CSS! #coding #webdev #tutorial',
    videoUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    likes: '1.2M',
    comments: '4.5K',
    shares: '22.1K',
    audio: 'Original Audio - dev_designer'
  },
  {
    id: '2',
    user: {
      name: 'foodie_queen',
      avatarUrl: 'https://picsum.photos/seed/user2/48/48',
    },
    caption: 'The perfect pasta recipe you\'ve been waiting for! 🍝 #food #recipe #pasta',
    videoUrl: 'https://test-videos.co.uk/vids/elephantsdream/mp4/h264/360/Elephants_Dream_360_10s_2MB.mp4',
    likes: '890K',
    comments: '2.1K',
    shares: '15.7K',
    audio: 'Upbeat Funk - Audio Library'
  },
  {
    id: '3',
    user: {
      name: 'cat_memes_daily',
      avatarUrl: 'https://picsum.photos/seed/user3/48/48',
    },
    caption: 'My cat\'s reaction to the new toy is priceless 😂 #cat #funny #pets',
    videoUrl: 'https://test-videos.co.uk/vids/sintel/mp4/h264/360/Sintel_360_10s_5MB.mp4',
    likes: '2.5M',
    comments: '11.2K',
    shares: '50.3K',
    audio: 'Funny Meow - Sound Effects'
  },
];

export default function Home() {
  return (
    <div className="bg-black h-dvh relative">
      <main className="h-full snap-y snap-mandatory overflow-y-scroll overflow-x-hidden">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </main>
      <BottomNavBar />
    </div>
  );
}
