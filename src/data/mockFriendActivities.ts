
import type { FriendActivity } from '@/lib/types';
import { mockUsers } from './mockUsers';
import { mockVideos } from './mockVideos';

// Helper function to generate past dates
const getPastDate = (daysAgo: number, hoursAgo: number = 0, minutesAgo: number = 0): string => {
  const date = new Date('2025-07-15T12:00:00.000Z'); // Use a fixed, static date to prevent hydration errors
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  date.setMinutes(date.getMinutes() - minutesAgo);
  return date.toISOString();
};

// Assuming mockUsers.user1 (CreativeCreator) is the current logged-in user.
// Their friends could be user2 (DanceMachine) and user3 (FoodieFanatic).

export const mockFriendActivities: FriendActivity[] = [
  {
    id: 'fa1',
    type: 'posted_video',
    actorUser: mockUsers.user2, // DanceMachine
    video: mockVideos.find(v => v.user.id === mockUsers.user2.id && v.id === '2'), // DanceMachine's "New dance challenge!" video
    timestamp: getPastDate(0, 0, 30), // 30 minutes ago
    linkTo: `/video/${mockVideos.find(v => v.id === '2')?.id}`,
  },
  {
    id: 'fa2',
    type: 'mentioned_you',
    actorUser: mockUsers.user3, // FoodieFanatic
    video: mockVideos.find(v => v.user.id === mockUsers.user3.id && v.id === '3'), // FoodieFanatic's "Cooking up a storm!" video
    targetUser: mockUsers.user1, // CreativeCreator was mentioned
    commentSnippet: `وصفة رائعة يا @${mockUsers.user1.username}! يجب أن تجربها.`,
    timestamp: getPastDate(0, 2, 0), // 2 hours ago
    linkTo: `/video/${mockVideos.find(v => v.id === '3')?.id}`,
  },
  {
    id: 'fa3',
    type: 'followed_someone',
    actorUser: mockUsers.user2, // DanceMachine
    targetUser: mockUsers.user4, // ArtExplorer (DanceMachine followed ArtExplorer)
    timestamp: getPastDate(0, 5, 0), // 5 hours ago
    linkTo: `/profile?userId=${mockUsers.user4.id}`,
  },
  {
    id: 'fa4',
    type: 'posted_video',
    actorUser: mockUsers.user3, // FoodieFanatic
    video: mockVideos.find(v => v.user.id === mockUsers.user3.id && v.id === '3'), // FoodieFanatic's "Cooking up a storm!" video (can be another one if more exist)
    timestamp: getPastDate(1, 0, 0), // 1 day ago
    linkTo: `/video/${mockVideos.find(v => v.id === '3')?.id}`,
  },
  {
    id: 'fa5',
    type: 'followed_someone',
    actorUser: mockUsers.user5, // Assuming user1 follows TravelBug
    targetUser: mockUsers.user2, // DanceMachine (TravelBug followed DanceMachine)
    timestamp: getPastDate(1, 10, 0), // 1 day 10 hours ago
    linkTo: `/profile?userId=${mockUsers.user2.id}`,
  },
];
