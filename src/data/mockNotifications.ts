
import type { Notification } from '@/lib/types';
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

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'follow',
    user: mockUsers.user2, // DanceMachine (Verified)
    message: 'بدأ بمتابعتك.',
    timestamp: getPastDate(0, 0, 5), // 5 minutes ago
    isRead: false,
    link: `/profile?userId=${mockUsers.user2.id}`, 
  },
  {
    id: 'bot_follow_1',
    type: 'bot_follow',
    user: mockUsers.bot_EchoSphere, // EchoSphereBot (Verified)
    message: 'بدأ بمتابعتك.',
    timestamp: getPastDate(0, 0, 7), // 7 minutes ago
    isRead: false,
    link: `/profile?userId=${mockUsers.bot_EchoSphere.id}`,
  },
  {
    id: '2',
    type: 'like',
    user: mockUsers.user3, // FoodieFanatic (Not Verified)
    message: 'أعجب بفيديو لك.',
    videoThumbnailUrl: mockVideos[0].thumbnailUrl, 
    videoId: mockVideos[0].id,
    targetContent: `"${mockVideos[0].caption.substring(0, 20)}..."`,
    timestamp: getPastDate(0, 1, 15), // 1 hour 15 minutes ago
    isRead: false,
    link: `/video/${mockVideos[0].id}`, 
  },
  {
    id: 'bot_like_1',
    type: 'bot_like',
    user: mockUsers.bot_TrendSpark, // TrendSparkplug (Not Verified)
    message: 'أعجب بفيديو لك.',
    videoThumbnailUrl: mockVideos[0].thumbnailUrl,
    videoId: mockVideos[0].id,
    targetContent: `"${mockVideos[0].caption.substring(0, 20)}..."`,
    timestamp: getPastDate(0, 1, 20), // 1 hour 20 minutes ago
    isRead: true,
    link: `/video/${mockVideos[0].id}`,
  },
  {
    id: '3',
    type: 'mention',
    user: mockUsers.user4, // ArtExplorer (Not Verified)
    message: 'ذكرك في تعليق.', // User's name part of contentPreview now
    contentPreview: `عمل رائع @${mockUsers.user1.username}!`, 
    videoThumbnailUrl: mockVideos[1].thumbnailUrl,
    videoId: mockVideos[1].id,
    timestamp: getPastDate(0, 3), // 3 hours ago
    isRead: true,
    link: `/video/${mockVideos[1].id}?commentId=xyz`, 
  },
  {
    id: 'bot_comment_1',
    type: 'bot_comment',
    user: mockUsers.bot_CommentCraft, // CommentCrafty (Not Verified)
    message: 'علّق على الفيديو الخاص بك.',
    contentPreview: 'منظر مذهل للغاية! لقطة رائعة. 🌅',
    videoThumbnailUrl: mockVideos[0].thumbnailUrl,
    videoId: mockVideos[0].id,
    timestamp: getPastDate(0, 3, 5), // 3 hours 5 minutes ago
    isRead: false,
    link: `/video/${mockVideos[0].id}?commentId=comment1-bot1`,
  },
  {
    id: '4',
    type: 'share',
    user: mockUsers.user5, // TravelBug (Verified)
    message: 'شارك الفيديو الخاص بك.',
    videoThumbnailUrl: mockVideos[0].thumbnailUrl,
    videoId: mockVideos[0].id,
    targetContent: `"${mockVideos[0].caption.substring(0, 20)}..."`,
    timestamp: getPastDate(1, 0, 0), // Yesterday
    isRead: false,
  },
  {
    id: '5',
    type: 'explore_feature',
    message: 'تم اختيار الفيديو الخاص بك للعرض في صفحة إكسبلور!',
    videoThumbnailUrl: mockVideos[3].thumbnailUrl,
    videoId: mockVideos[3].id,
    targetContent: `"${mockVideos[3].caption.substring(0, 20)}..."`,
    timestamp: getPastDate(1, 5), // Yesterday + 5 hours
    isRead: true,
    link: `/video/${mockVideos[3].id}`,
  },
  {
    id: '6',
    type: 'reply',
    user: mockUsers.user2, // DanceMachine (Verified)
    message: 'رد على تعليقك.',
    contentPreview: 'شكرًا لك! سعيد لأنه أعجبك.',
    targetContent: `على الفيديو "${mockVideos.find(v => v.id === '2')?.caption ?? 'video'}"`, 
    videoThumbnailUrl: mockVideos[1].thumbnailUrl, 
    videoId: mockVideos[1].id,
    timestamp: getPastDate(2, 0 ,0), // 2 days ago
    isRead: false,
    link: `/video/${mockVideos[1].id}?commentId=abc&replyId=def`,
  },
  {
    id: '7',
    type: 'direct_message',
    user: mockUsers.user3, // FoodieFanatic (Not Verified)
    message: 'لديك رسالة جديدة منه.', // Adjusted message
    contentPreview: 'مرحبًا! أردت أن أسألك عن...',
    timestamp: getPastDate(2, 2), // 2 days 2 hours ago
    isRead: false,
    link: `/messages/${mockUsers.user3.id}`, 
  },
  {
    id: '8',
    type: 'link_copied',
    user: mockUsers.user4, // ArtExplorer (Not Verified)
    message: 'قام بنسخ رابط الفيديو الخاص بك.',
    videoThumbnailUrl: mockVideos[0].thumbnailUrl,
    videoId: mockVideos[0].id,
    targetContent: `"${mockVideos[0].caption.substring(0, 20)}..."`,
    timestamp: getPastDate(3, 0 ,0), // 3 days ago
    isRead: true,
  },
  {
    id: '9',
    type: 'app_update',
    message: 'تحديث جديد للتطبيق متوفر الآن!',
    contentPreview: 'تحقق من الميزات الجديدة والتحسينات.',
    timestamp: getPastDate(4, 0 ,0), // 4 days ago
    isRead: false,
    link: '/whats-new', 
  },
  {
    id: '10',
    type: 'report_status',
    message: 'تحديث بخصوص بلاغك الأخير.',
    contentPreview: 'تمت مراجعة بلاغك واتخاذ الإجراء المناسب. شكرًا لمساعدتك في الحفاظ على مجتمعنا آمنًا.',
    timestamp: getPastDate(5, 0 ,0), // 5 days ago
    isRead: true,
  },
  {
    id: '11',
    type: 'community_warning',
    message: 'تحذير بخصوص سلوكك الأخير.',
    contentPreview: 'لقد تلقينا بلاغات تفيد بأن محتواك قد خالف إرشادات المجتمع. يرجى مراجعة إرشاداتنا.',
    timestamp: getPastDate(6, 0 ,0), // 6 days ago
    isRead: false,
    link: '/community-guidelines', 
  },
  {
    id: '12',
    type: 'like',
    user: mockUsers.user4, // ArtExplorer (Not Verified)
    message: 'أعجب بتعليق لك.',
    targetContent: `على الفيديو "${mockVideos.find(v => v.id === '1')?.caption ?? 'video'}"`,
    timestamp: getPastDate(0, 0, 30), // 30 minutes ago
    isRead: false,
  },
];
