
import type { LiveStream } from '@/lib/types';
import { mockUsers } from './mockUsers';

export const mockLiveStreams: LiveStream[] = [
  {
    id: 'live_1',
    hosts: [mockUsers.user2, mockUsers.user4], // 2 hosts
    title: 'Live Dance Battle! 🏆',
    thumbnailUrl: 'https://picsum.photos/seed/live1/450/800',
    dataAiHint: 'people dancing live',
    viewers: 12500,
    tags: ['Popular', 'Dance', 'For You', 'Multi-Host'],
  },
  {
    id: 'live_2',
    hosts: [mockUsers.user3, mockUsers.user1, mockUsers.user5], // 3 hosts
    title: 'Cooking a 5-Course Meal LIVE!',
    thumbnailUrl: 'https://picsum.photos/seed/live2/450/800',
    dataAiHint: 'cooking show kitchen',
    viewers: 8200,
    tags: ['Popular', 'Cooking', 'Multi-Host'],
  },
  {
    id: 'live_3',
    hosts: [mockUsers.user5, mockUsers.user2, mockUsers.user3, mockUsers.user4], // 4 hosts
    title: 'Sunset over the Grand Canyon',
    thumbnailUrl: 'https://picsum.photos/seed/live3/450/800',
    dataAiHint: 'grand canyon sunset',
    viewers: 25600,
    tags: ['Popular', 'Travel', 'High Interaction', 'Multi-Host'],
  },
  {
    id: 'live_4',
    hosts: [mockUsers.user4], // 1 host
    title: 'Painting a new masterpiece 🎨',
    thumbnailUrl: 'https://picsum.photos/seed/live4/450/800',
    dataAiHint: 'artist painting canvas',
    viewers: 4500,
    tags: ['For You', 'Art'],
  },
  {
    id: 'live_5',
    hosts: [mockUsers.user1], // 1 host with guest requests
    title: 'Q&A and Chill Session - accepting guests!',
    thumbnailUrl: 'https://picsum.photos/seed/live5/450/800',
    dataAiHint: 'person talking camera',
    viewers: 18300,
    tags: ['Popular', 'For You', 'High Interaction', 'Guests'],
    guestRequests: [mockUsers.user2, mockUsers.user3, mockUsers.user4, mockUsers.user5],
  },
  {
    id: 'live_6',
    hosts: [{ ...mockUsers.user1, name: 'FamousPerson', username: 'official_star', isVerified: true }],
    title: 'Special Announcement!',
    thumbnailUrl: 'https://picsum.photos/seed/live6/450/800',
    dataAiHint: 'celebrity announcement',
    viewers: 152000,
    tags: ['Popular', 'High Interaction', 'Famous Personalities'],
  },
   {
    id: 'live_7',
    hosts: [{ ...mockUsers.user2, name: 'ProGamer', username: 'pro_gamer_official', isVerified: true }],
    title: 'Championship Finals - Live Gameplay!',
    thumbnailUrl: 'https://picsum.photos/seed/live7/450/800',
    dataAiHint: 'gamer playing computer',
    viewers: 78000,
    tags: ['Popular', 'Gaming', 'High Interaction'],
  },
  {
    id: 'live_8',
    hosts: [{ ...mockUsers.user3, name: 'MusicianLive', username: 'musician_live', isVerified: false }],
    title: 'Acoustic Session & Song Requests',
    thumbnailUrl: 'https://picsum.photos/seed/live8/450/800',
    dataAiHint: 'musician playing guitar',
    viewers: 9800,
    tags: ['For You', 'Music'],
  },
];
