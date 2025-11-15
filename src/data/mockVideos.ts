
import type { Video, Comment } from '@/lib/types';
import { mockUsers } from './mockUsers';

const placeholderVideoUrls = [
    "https://videos.pexels.com/video-files/853874/853874-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/4434246/4434246-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/4690334/4690334-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/5493212/5493212-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/857395/857395-hd_1920_1080_25fps.mp4",
    "https://videos.pexels.com/video-files/3254011/3254011-hd_1080_1920_30fps.mp4",
    "https://videos.pexels.com/video-files/4489634/4489634-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/5899268/5899268-hd_1920_1080_25fps.mp4",
    "https://videos.pexels.com/video-files/4702443/4702443-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/4784405/4784405-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/7578543/7578543-hd_1080_1920_25fps.mp4",
    "https://videos.pexels.com/video-files/8098338/8098338-hd_1080_1920_25fps.mp4"
];

const getPastDate = (daysAgo: number, hoursAgo: number = 0, minutesAgo: number = 0): string => {
  const date = new Date('2025-07-15T12:00:00.000Z'); // Use a fixed, static date to prevent hydration errors
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  date.setMinutes(date.getMinutes() - minutesAgo);
  return date.toISOString();
};

const generateComments = (count: number, videoId: string): Comment[] => {
    if (count === 0) return [];
    const comments: Comment[] = [];
    const users = [mockUsers.user2, mockUsers.user3, mockUsers.user4, mockUsers.user5, mockUsers.bot_CommentCraft, mockUsers.bot_EchoSphere];
    const sampleComments = [
      "This is amazing!", "I love this!", "So cool!", "Great video!", "Wow!", "Keep it up!", "Incredible stuff.", "Mind blowing!",
      "I can't believe it!", "This made my day.", "Awesome content.", "So inspiring.", "You're the best!", "Never seen anything like this."
    ];
    for (let i = 0; i < count; i++) {
        const user = users[i % users.length];
        comments.push({
            id: `comment-${videoId}-${i + 1}`,
            user: user,
            text: sampleComments[i % sampleComments.length],
            timestamp: getPastDate(Math.floor(i/5), i % 24, i % 60),
            likes: Math.floor(Math.random() * 200),
        });
    }
    return comments;
}

export const mockVideos: Video[] = [
  {
    id: '1',
    user: mockUsers.user1,
    videoUrl: placeholderVideoUrls[0],
    thumbnailUrl: 'https://picsum.photos/seed/vid1/360/640',
    dataAiHint: 'sunset landscape',
    caption: 'الجزء الثالث والأخير قصه اليهودي حينما اقبل على الامام علي عليه السلام الشفاء ابنته.. قصة جميلة تستحق المشاهدة #kartal #asmrvideo #foryoupage',
    likes: 14200, 
    comments: 178,
    shares: 528,
    isLiked: false,
    createdAt: getPastDate(0, 5),
    musicTitle: 'نرجيله بصراوي - Original Sound',
    commentsData: [
      { id: 'comment1-1', user: mockUsers.user2, text: 'Wow, incredible!', timestamp: getPastDate(0,0,10), likes: 15 },
      { id: 'comment1-bot1', user: mockUsers.bot_CommentCraft, text: 'Absolutely stunning view! Great shot. 🌅', timestamp: getPastDate(0,0,5), likes: 8 },
    ],
  },
  {
    id: '2',
    user: mockUsers.user2,
    videoUrl: placeholderVideoUrls[1],
    thumbnailUrl: 'https://picsum.photos/seed/vid2/360/640',
    dataAiHint: 'dance choreography',
    caption: 'New dance challenge! Who can do this? 💃🕺 #dance',
    likes: 22301,
    comments: 4,
    shares: Math.floor(22301 / 20 + 2 / 10),
    isLiked: true,
    createdAt: getPastDate(1, 2),
    musicTitle: 'Upbeat Funk - AudioLibrary',
    commentsData: [
      { id: 'comment2-1', user: mockUsers.user1, text: 'Smooth moves!', timestamp: getPastDate(0,0,15), likes: 22 },
      { id: 'comment2-bot1', user: mockUsers.bot_EchoSphere, text: 'This is lit! 🔥🔥🔥 #DanceChallengeAccepted', timestamp: getPastDate(0,0,8), likes: 3 },
      { id: 'comment2-2', user: mockUsers.user3, text: "I'm going to try this tomorrow!", timestamp: getPastDate(0,0,25), likes: 10 },
      { id: 'comment2-3', user: mockUsers.user4, text: "You make it look so easy!", timestamp: getPastDate(0,0,28), likes: 18 },
    ],
  },
  {
    id: '3',
    user: mockUsers.user3,
    videoUrl: placeholderVideoUrls[2],
    thumbnailUrl: 'https://picsum.photos/seed/vid3/360/640',
    dataAiHint: 'cooking food',
    caption: 'Cooking up a storm! 🍳 #food #recipe',
    likes: 8700,
    comments: 150,
    shares: Math.floor(8700 / 20 + 150 / 10),
    isLiked: false,
    createdAt: getPastDate(2, 0),
    musicTitle: 'Kitchen Sounds - Original',
    commentsData: generateComments(150, '3'),
  },
  {
    id: '4',
    user: mockUsers.user1, 
    videoUrl: placeholderVideoUrls[3],
    thumbnailUrl: 'https://picsum.photos/seed/vid4/360/640',
    dataAiHint: 'art project',
    caption: 'My latest art project. What do you think? #art #creative',
    likes: 15200,
    comments: 512,
    shares: Math.floor(15200 / 20 + 512 / 10),
    isLiked: true,
    createdAt: getPastDate(3, 8),
    musicTitle: 'Lo-fi Beats - ChillHop',
    commentsData: generateComments(512, '4'),
  },
   {
    id: '5',
    user: mockUsers.user5,
    videoUrl: placeholderVideoUrls[4],
    thumbnailUrl: 'https://picsum.photos/seed/vid5/360/640',
    dataAiHint: 'mountain adventure',
    caption: 'Lost in the mountains. Pure bliss! ⛰ #adventure #nature',
    likes: 19800,
    comments: 870,
    shares: Math.floor(19800 / 20 + 870 / 10),
    isLiked: false,
    createdAt: getPastDate(5, 1),
    musicTitle: 'Epic Adventure - CinematicTracks',
    commentsData: generateComments(870, '5'),
  },
  {
    id: '6',
    user: mockUsers.user1, 
    videoUrl: placeholderVideoUrls[5],
    thumbnailUrl: 'https://picsum.photos/seed/vid6/360/640',
    dataAiHint: 'tech gadget',
    caption: 'Quick tech tip for everyone! #techtips #gadgets',
    likes: 7500,
    comments: 120,
    shares: Math.floor(7500 / 20 + 120 / 10),
    isLiked: false,
    createdAt: getPastDate(8, 0),
    musicTitle: 'Tech House - Upbeat',
    commentsData: generateComments(120, '6'),
  },
  {
    id: '7',
    user: mockUsers.user1, 
    videoUrl: placeholderVideoUrls[6],
    thumbnailUrl: 'https://picsum.photos/seed/vid7/360/640',
    dataAiHint: 'friends fun',
    caption: 'Weekend vibes with friends! #weekend #fun',
    likes: 12000,
    comments: 300,
    shares: Math.floor(12000 / 20 + 300 / 10),
    isLiked: true,
    createdAt: getPastDate(10, 4),
    musicTitle: 'Good Times - PopHits',
    commentsData: generateComments(300, '7'),
  },
  {
    id: '8',
    user: mockUsers.user4,
    videoUrl: placeholderVideoUrls[7],
    thumbnailUrl: 'https://picsum.photos/seed/vid8/360/640',
    dataAiHint: 'city timelapse',
    caption: 'City lights timelapse. Mesmerizing! #citylife #timelapse',
    likes: 31000,
    comments: 1200,
    shares: Math.floor(31000 / 20 + 1200 / 10),
    isLiked: false,
    createdAt: getPastDate(12, 0),
    musicTitle: 'Synthwave Dreams - RetroWave',
    commentsData: generateComments(1200, '8'),
  },
  {
    id: '9',
    user: mockUsers.user2,
    videoUrl: placeholderVideoUrls[8],
    thumbnailUrl: 'https://picsum.photos/seed/vid9/360/640',
    dataAiHint: 'street performance',
    caption: 'Street performer was incredible today! #streetart #performance',
    likes: 18500,
    comments: 450,
    shares: Math.floor(18500 / 20 + 450 / 10),
    isLiked: true,
    createdAt: getPastDate(15, 0),
    musicTitle: 'Acoustic Guitar - IndieFolk',
    commentsData: generateComments(450, '9'),
  },
  {
    id: '10',
    user: mockUsers.user3,
    videoUrl: placeholderVideoUrls[9],
    thumbnailUrl: 'https://picsum.photos/seed/vid10/360/640',
    dataAiHint: 'market food',
    caption: 'Exploring the local food market. So many amazing smells and tastes! #foodie #localmarket',
    likes: 9800,
    comments: 250,
    shares: Math.floor(9800 / 20 + 250 / 10),
    isLiked: false,
    createdAt: getPastDate(20, 0),
    musicTitle: 'Jazzy Morning - CafeMusic',
    commentsData: generateComments(250, '10'),
  },
  {
    id: '11',
    user: mockUsers.user5,
    videoUrl: placeholderVideoUrls[10],
    thumbnailUrl: 'https://picsum.photos/seed/vid11/360/640',
    dataAiHint: 'beach waves',
    caption: 'Nothing beats the sound of the ocean. #beach #ocean #relax',
    likes: 45000,
    comments: 1800,
    shares: Math.floor(45000 / 20 + 1800 / 10),
    isLiked: true,
    createdAt: getPastDate(25, 0),
    musicTitle: 'Ocean Waves - NatureSounds',
    commentsData: generateComments(1800, '11'),
  },
  {
    id: '12',
    user: mockUsers.user1,
    videoUrl: placeholderVideoUrls[11],
    thumbnailUrl: 'https://picsum.photos/seed/vid12/360/640',
    dataAiHint: 'abstract animation',
    caption: 'A little animation I have been working on. #animation #motiongraphics #creative',
    likes: 25000,
    comments: 900,
    shares: Math.floor(25000 / 20 + 900 / 10),
    isLiked: false,
    createdAt: getPastDate(30, 0),
    musicTitle: 'Glitch - ElectronicBeats',
    commentsData: generateComments(900, '12'),
  },
];
