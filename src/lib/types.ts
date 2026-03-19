
export type Video = {
  id: string;
  user: User; 
  videoUrl: string;
  thumbnailUrl?: string;
  dataAiHint?: string;
  caption: string;
  likes: number;
  comments: number; // Total count of comments
  shares?: number; // Total count of shares
  views?: number; // Total views
  isLiked?: boolean;
  commentsData?: Comment[]; // Detailed comments
  createdAt?: string;
  musicTitle?: string;
  isTrending?: boolean; // New: Flag for trending content
  engagementScore?: number; // New: Calculated score for algorithm
};

export type User = {
  id: string;
  name: string;
  username: string; // Added username field
  avatarUrl: string;
  dataAiHint?: string;
  followers?: number;
  following?: number;
  totalLikes?: number;
  bio?: string; // Max 100 words
  isVerified?: boolean; // Added for verification status
};

export type Comment = {
  id: string;
  user: User; // The user who made the comment
  text: string;
  timestamp: string; // ISO date string
  likes?: number; // Number of likes on the comment
  replies?: Comment[]; // Nested replies
};

export type VideoFilter = 
  | 'none' 
  | 'grayscale' 
  | 'sepia' 
  | 'invert'
  | 'brightness'
  | 'contrast'
  | 'saturate'
  | 'blur'
  | 'hue-rotate'
  // Placeholders for combined/beauty filters
  | 'contrast-saturate'
  | 'brightness-saturate'
  | 'hue-saturate';


export type NotificationType =
  | 'follow'
  | 'like'
  | 'share'
  | 'explore_feature'
  | 'link_copied'
  | 'mention'
  | 'reply'
  | 'direct_message'
  | 'app_update'
  | 'report_status'
  | 'community_warning'
  | 'bot_comment' // New type for bot comments
  | 'bot_like'    // New type for bot likes
  | 'bot_follow'; // New type for bot follows

export type Notification = {
  id: string;
  type: NotificationType;
  user?: User; // User who initiated the action (e.g., liked your video, followed you)
  actorName?: string; // Fallback if user object isn't available or for system messages
  message: string; // Main notification text (can be a translation key later)
  contentPreview?: string; // e.g., comment text, DM snippet, video caption
  timestamp: string; // ISO date string
  isRead: boolean;
  link?: string; // Optional link to navigate to (e.g., profile, video, comment section)
  videoId?: string; // If related to a specific video
  videoThumbnailUrl?: string; // Thumbnail of the related video
  targetContent?: string; // e.g. "your video", "your comment"
};

export type FriendActivityType =
  | 'posted_video' // Friend posted a new video
  | 'mentioned_you' // Friend mentioned you in their video's comment or caption
  | 'followed_someone'; // Friend followed a new user

export interface FriendActivity {
  id: string;
  type: FriendActivityType;
  actorUser: User; // The friend who performed the action
  timestamp: string; // ISO date string
  video?: Video; // Relevant for 'posted_video', 'mentioned_you'
  targetUser?: User; // The user who was followed (for 'followed_someone') or you (for 'mentioned_you')
  commentSnippet?: string; // For 'mentioned_you'
  linkTo?: string; // e.g. link to video or targetUser's profile
}

export type TransactionStatus = 'successful' | 'failed' | 'pending';
export type TransactionType = 'purchase' | 'withdrawal' | 'gift_sent' | 'gift_received' | 'earning' | 'bonus';

export interface Transaction {
  id: string;
  date: string; // ISO date string
  description: string;
  amountAppCurrency: number | null; // Can be positive or negative, or null if not applicable
  amountUSD: number | null; // Can be positive or negative, or null if not applicable
  status: TransactionStatus;
  type: TransactionType;
}

export type GiftCategory = 'Popular' | 'Classic' | 'Premium';

export interface LiveGift {
  id:string;
  nameKey: string; 
  icon?: React.ElementType;
  emoji?: string;
  imagePlaceholder?: string;
  dataAiHint?: string;
  priceHCoins: number;
  category: GiftCategory;
  animationType?: 'default' | 'premium';
  premiumAnimationUrl?: string; // URL for the special video effect
}

export interface GiftAnimation {
  id: string;
  gift: LiveGift;
  quantity: number;
}
    
export type LiveStream = {
  id: string;
  hosts: User[];
  title: string;
  thumbnailUrl: string;
  dataAiHint?: string;
  viewers: number;
  tags: string[];
  guestRequests?: User[]; // For users requesting to join
};

export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  category: string;
  coverUrl: string;
  duration: string;
  plays: number;
  audioUrl: string; // New: Unique audio URL for each track
};

export type MusicCategory = {
  id: string;
  name: { en: string; ar: string };
  emoji: string;
};
