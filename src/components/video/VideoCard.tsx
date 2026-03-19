
"use client";

import React, { useRef, useState, useEffect, useCallback } from 'react';
import type { Video, LiveGift, Comment } from '@/lib/types';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { MessageCircleMore, Play, Pause, Heart as HeartIcon, Copy, Twitter, Facebook, MessageSquare as WhatsappIcon, Plus, Smile, AtSign, Settings, Wallet, LayoutDashboard, QrCode, Music2, Bookmark, Share2, Disc3, Check, RadioTower, Gift, Youtube, Send as TelegramIcon, X, ChevronsDown, Flame, TrendingUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn, formatCount } from '@/lib/utils';
import { useToast } from "@/hooks/use-toast";
import { UserProfileDialog } from '@/components/profile/UserProfileDialog';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { VerifiedBadgeIcon } from '@/components/ui/VerifiedBadgeIcon';
import { format, formatDistanceToNowStrict } from 'date-fns';
import Link from 'next/link';
import { useUserActions } from '@/context/UserActionsContext';
import { VideoGiftPopover } from './VideoGiftPopover';
import { ScrollArea } from '../ui/scroll-area';
import { CommentItem } from './CommentItem';

interface VideoCardProps {
  video: Video;
  onSendGift: (gift: LiveGift, quantity: number) => void;
  userHCoins: number;
}

const currentLanguage: 'ar' | 'en' = 'ar';
const COMMENTS_PER_PAGE = 20;

const videoCardTranslations = {
  sendGift: { en: 'Send Gift', ar: 'إرسال هدية' },
  gifts: { en: 'Gifts', ar: 'الهدايا' },
  giftSent: { en: "Gift Sent!", ar: "تم إرسال الهدية!" },
  giftSentDesc: { en: "You sent {giftName} to {creatorName}.", ar: "لقد أرسلت {giftName} إلى {creatorName}." },
  popularGiftsTitle: { en: "Popular Gifts", ar: "هدايا شائعة" },
  sendGiftButton: { en: "Send", ar: "إرسال" },
  hKoinCurrencyShort: { en: "HK", ar: "هـ.ك" },
  rechargeBalanceLink: { en: "Recharge your balance", ar: "إعادة شحن رصيدك" },
  giftRose: { en: "Rose", ar: "وردة" },
  giftHeart: { en: "Heart", ar: "قلب" },
  giftIceCream: { en: "Ice Cream", ar: "آيس كريم" },
  giftPanda: { en: "Panda", ar: "باندا" },
  giftDiamond: { en: "Diamond", ar: "ماسة" },
  giftSportsCar: { en: "Sports Car", ar: "سيارة رياضية" },
  giftSmallLion: { en: "Small Lion", ar: "أسد صغير" },
  giftLargeLion: { en: "Large Lion", ar: "أسد كبير" },
  giftLogoSunglasses: { en: "Logo Sunglasses", ar: "نظارات شعار" },
  giftPrivateJet: { en: "Private Jet", ar: "طائرة خاصة" },
  giftAnniversaryLogo: { en: "1st Anniversary", ar: "الذكرى السنوية الأولى" },
  giftPrivateYacht: { en: "Private Yacht", ar: "يخت خاص" },
  giftCruiseShip: { en: "Cruise Ship", ar: "سفينة سياحية" },
  giftFireDragon: { en: "Fire Dragon", ar: "تنين ناري" },
  giftLegendaryDragon: { en: "Legendary Dragon", ar: "تنين أسطوري" },
  viewProfile: { en: 'View profile of', ar: 'عرض ملف' },
  followUser: { en: 'Follow user', ar: 'متابعة المستخدم' },
  unfollowUser: { en: 'Unfollow user', ar: 'إلغاء متابعة المستخدم' },
  followed: { en: 'Followed', ar: 'تمت المتابعة' },
  unfollowed: { en: 'Unfollowed', ar: 'أُلغيت المتابعة' },
  nowFollowing: { en: 'You are now following', ar: 'أنت تتابع الآن' },
  youUnfollowed: { en: 'You have unfollowed', ar: 'لقد ألغيت متابعة' },
  liked: { en: 'Liked', ar: 'أعجبني' },
  like: { en: 'Like', ar: 'إعجاب' },
  comment: { en: 'Comment', ar: 'تعليق' },
  bookmark: { en: 'Bookmark', ar: 'حفظ' },
  exploreAndShare: { en: 'Explore & Share', ar: 'استكشف وشارك' },
  viewSoundDetails: { en: 'View sound details', ar: 'عرض تفاصيل الصوت' },
  pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
  play: { en: 'Play', ar: 'تشغيل' },
  linkCopiedTitle: { en: 'Link Copied!', ar: 'تم نسخ الرابط!' },
  linkCopiedDesc: { en: 'Video link copied to your clipboard.', ar: 'تم نسخ رابط الفيديو إلى الحافظة.' },
  copyFailedTitle: { en: 'Copy Failed', ar: 'فشل النسخ' },
  copyFailedDesc: { en: 'Could not copy the video link. Please try again.', ar: 'تعذر نسخ رابط الفيديو. يرجى المحاولة مرة أخرى.' },
  likedVideo: { en: 'Liked video!', ar: 'أعجبني الفيديو!' },
  unlikedVideo: { en: 'Unliked video', ar: 'ألغيت الإعجاب بالفيديو' },
  emptyCommentTitle: { en: 'Empty Comment', ar: 'تعليق فارغ' },
  emptyCommentDesc: { en: 'Please write a comment before posting.', ar: 'الرجاء كتابة تعليق قبل النشر.' },
  commentPostedTitle: { en: 'Comment Posted (Demo)', ar: 'تم نشر التعليق (تجريبي)' },
  commentPostedDesc: { en: 'Your comment: "{comment}" would appear here.', ar: 'تعليقك: "{comment}" سيظهر هنا.' },
  addEmoji: { en: 'Added emoji (demo)', ar: 'تم إضافة رمز تعبيري (تجريبي)' },
  mentionUser: { en: 'Type username to mention (demo)', ar: 'اكتب اسم المستخدم للإشارة (تجريبي)' },
  addGifBtn: { en: 'Add GIF (demo)', ar: 'إضافة صورة متحركة (تجريبي)' },
  postBtn: { en: 'Post', ar: 'نشر' },
  shareGeneric: { en: 'Share...', ar: 'مشاركة...' },
  shareTelegram: { en: 'Telegram', ar: 'تيليجرام' },
  shareYoutube: { en: 'YouTube', ar: 'يوتيوب' },
  commentsTitle: { en: '{count} comments', ar: '{count} تعليقات' },
  loadMoreComments: { en: 'Load more replies', ar: 'تحميل المزيد من الردود' },
  noComments: { en: 'No comments yet. Be the first!', ar: 'لا توجد تعليقات حتى الآن. كن أول من يعلق!' },
  commentPlaceholder: { en: 'Add a comment...', ar: 'أضف تعليقًا...' },
  videoBookmarked: { en: 'Video bookmarked! (Demo)', ar: 'تم حفظ الفيديو! (تجريبي)' },
  videoBookmarkedDesc: { en: 'You can find it in your profile.', ar: 'يمكنك العثور عليه في ملفك الشخصي.' },
  soundPage: { en: 'Sound Page (Demo)', ar: 'صفحة الصوت (تجريبي)' },
  soundPageDesc: { en: 'This would navigate to the sound details page.', ar: 'سيؤدي هذا إلى الانتقال إلى صفحة تفاصيل الصوت.' },
  copyLinkBtn: { en: 'Copy Link', ar: 'نسخ الرابط' },
  trendingNow: { en: 'Trending Now', ar: 'ترند الآن' },
};

interface ActionButtonProps extends ButtonProps {
  icon?: React.ReactNode;
  label: string;
  count?: string | number;
}

const ActionButton = React.memo(React.forwardRef<HTMLButtonElement, ActionButtonProps>(
  ({ icon, label, count, ...props }, ref) => (
    <div className="flex flex-col items-center w-12">
      <Button
        ref={ref}
        variant="ghost"
        className="text-white rounded-full bg-transparent w-12 h-12 p-0 flex items-center justify-center focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-accent hover:bg-black/20"
        aria-label={label}
        {...props}
      >
        {icon}
      </Button>
      {count !== undefined && count !== '' && (
        <span className="text-xs font-semibold text-white drop-shadow mt-0.5 leading-tight">
          {formatCount(Number(count))}
        </span>
      )}
    </div>
  )
));
ActionButton.displayName = 'ActionButton';

export function VideoCard({ video, onSendGift, userHCoins }: ActionButtonProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayPauseButton, setShowPlayPauseButton] = useState(false);
  let playPauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [clientBookmarksCount, setClientBookmarksCount] = useState(1393); // from image
  const [clientGiftsCount, setClientGiftsCount] = useState(0);

  const { toast } = useToast();
  const { isFollowing, toggleFollow, isLiked, toggleLike } = useUserActions();

  const isFollowingCreator = isFollowing(video.user.id);
  const loggedInUserId = 'user1';
  const currentlyLiked = isLiked(video.id);

  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false);
  const [isCommentSheetOpen, setIsCommentSheetOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [formattedDate, setFormattedDate] = useState('');
  const [visibleComments, setVisibleComments] = useState(COMMENTS_PER_PAGE);

  let displayLikes = video.likes;
  if (video.isLiked && !currentlyLiked) {
    displayLikes--;
  }
  if (!video.isLiked && currentlyLiked) {
    displayLikes++;
  }

  const translationsForPopover = React.useMemo(() => {
    return Object.keys(videoCardTranslations).reduce((acc, key) => {
      const typedKey = key as keyof typeof videoCardTranslations;
      const translationObject = videoCardTranslations[typedKey];
      if (typeof translationObject === 'object' && 'en' in translationObject && 'ar' in translationObject) {
         acc[typedKey] = translationObject[currentLanguage];
      }
      return acc;
    }, {} as Record<string, string>);
  }, []);

  useEffect(() => {
    const formatUploadDate = (dateString?: string): string => {
      if (!dateString) return '';
      const date = new Date(dateString);
      const now = new Date();
      const diffInDays = (now.getTime() - date.getTime()) / (1000 * 3600 * 24);

      if (diffInDays < 7) {
        return formatDistanceToNowStrict(date)
          .replace(/ seconds?/, 's')
          .replace(/ minutes?/, 'm')
          .replace(/ hours?/, 'h')
          .replace(/ days?/, 'd');
      }
      
      return format(date, 'M-d');
    };
    setFormattedDate(formatUploadDate(video.createdAt));
  }, [video.createdAt]);

  useEffect(() => {
    setClientGiftsCount(Math.floor(video.likes / 50 + video.comments / 20));
  }, [video]);

  const handleFollowToggle = useCallback(() => {
    toggleFollow(video.user.id);
    toast({
        title: !isFollowingCreator ? translationsForPopover.followed : translationsForPopover.unfollowed,
        description: `${!isFollowingCreator ? translationsForPopover.nowFollowing : translationsForPopover.youUnfollowed} ${video.user.name}.`,
        duration: 3000,
    });
  }, [toast, video.user, isFollowingCreator, toggleFollow, translationsForPopover]);

  const handleSocialShare = useCallback((platform: 'twitter' | 'facebook' | 'whatsapp' | 'telegram' | 'youtube' | 'generic') => {
    const videoUrl = `${window.location.origin}/video/${video.id}`;
    const text = encodeURIComponent(`Watch this cool video: ${video.caption}`);
    const urlOnly = encodeURIComponent(videoUrl);
    let shareUrl = '';

    switch (platform) {
        case 'twitter': shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${urlOnly}`; break;
        case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${urlOnly}`; break;
        case 'whatsapp': shareUrl = `https://api.whatsapp.com/send?text=${text}%20${urlOnly}`; break;
        case 'telegram': shareUrl = `https://t.me/share/url?url=${urlOnly}&text=${text}`; break;
        case 'youtube':
            toast({ title: 'Sharing to YouTube not directly supported', description: 'Please copy the link to share on YouTube.' });
            return;
        case 'generic':
            if (navigator.share) {
                navigator.share({
                    title: `Check out this video!`,
                    text: `Watch this cool video: ${video.caption}`,
                    url: videoUrl,
                }).catch(console.error);
            } else {
                toast({ title: 'Share not supported', description: 'Your browser does not support the native share feature.' });
            }
            break;
    }
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
    setIsSharePopoverOpen(false);
  }, [video.id, video.caption, toast]);

  const handleCopyLink = useCallback(() => {
    const videoUrl = `${window.location.origin}/video/${video.id}`;
    navigator.clipboard.writeText(videoUrl)
      .then(() => {
        toast({
          title: translationsForPopover.linkCopiedTitle,
          description: translationsForPopover.linkCopiedDesc,
        });
        setIsSharePopoverOpen(false);
      })
      .catch((err) => {
        console.error('Failed to copy link: ', err);
        toast({
          title: translationsForPopover.copyFailedTitle,
          description: translationsForPopover.copyFailedDesc,
          variant: "destructive",
        });
        setIsSharePopoverOpen(false);
      });
  }, [toast, video.id, translationsForPopover]);

  const resetPlayPauseButtonTimeout = useCallback(() => {
    if (playPauseTimeoutRef.current) {
      clearTimeout(playPauseTimeoutRef.current);
    }
    setShowPlayPauseButton(true);
    playPauseTimeoutRef.current = setTimeout(() => {
      setShowPlayPauseButton(false);
    }, 2000);
  }, []);

  const togglePlay = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused || videoRef.current.ended) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
      }
      resetPlayPauseButtonTimeout();
    }
  }, [resetPlayPauseButtonTimeout]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    videoElement.addEventListener('play', handlePlay);
    videoElement.addEventListener('pause', handlePause);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
            videoElement.play().catch(() => setIsPlaying(false));
        } else {
          videoElement.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(videoElement);

    return () => {
      if (videoElement) {
        videoElement.removeEventListener('play', handlePlay);
        videoElement.removeEventListener('pause', handlePause);
        observer.unobserve(videoElement);
        if (!videoElement.paused) {
          videoElement.pause();
        }
      }
      if (playPauseTimeoutRef.current) {
        clearTimeout(playPauseTimeoutRef.current);
      }
    };
  }, [video]);

  const handleToggleLike = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    toggleLike(video.id);
    toast({
        title: !currentlyLiked ? translationsForPopover.likedVideo : translationsForPopover.unlikedVideo,
        duration: 2000,
    })
  }, [currentlyLiked, toggleLike, video.id, toast, translationsForPopover]);

  const handlePostComment = useCallback(() => {
    if (!commentText.trim()) {
      toast({
        title: translationsForPopover.emptyCommentTitle,
        description: translationsForPopover.emptyCommentDesc,
        variant: "destructive",
        duration: 3000,
      });
      return;
    }
    toast({
      title: translationsForPopover.commentPostedTitle,
      description: translationsForPopover.commentPostedDesc.replace('{comment}', commentText),
      duration: 3000,
    });
    setCommentText('');
    // In a real app, this new comment would be added to the commentsData list.
  }, [toast, commentText, translationsForPopover]);
  
  const handleSendGiftAndNotify = useCallback((gift: LiveGift, quantity: number) => {
    onSendGift(gift, quantity);
    const giftNameKey = gift.nameKey as keyof typeof videoCardTranslations;
    const giftName = translationsForPopover[giftNameKey] || gift.nameKey;
    toast({
        title: translationsForPopover.giftSent,
        description: translationsForPopover.giftSentDesc
            .replace('{giftName}', `${giftName} (x${quantity})`)
            .replace('{creatorName}', video.user.name),
    });
    // setIsGiftSheetOpen(false); // This is handled in the VideoGiftPopover now
    setClientGiftsCount(prev => prev + quantity);
  }, [onSendGift, toast, video.user.name, translationsForPopover]);

  const handleAddEmojiPlaceholder = useCallback(() => {
    setCommentText(prev => prev + "😀 ");
    toast({ title: translationsForPopover.addEmoji, duration: 1500 });
  }, [toast, translationsForPopover]);

  const handleAddMentionPlaceholder = useCallback(() => {
    setCommentText(prev => prev + "@");
    toast({ title: translationsForPopover.mentionUser, duration: 2000 });
  }, [toast, translationsForPopover]);

  const handleAddGifPlaceholder = useCallback(() => {
    toast({ title: translationsForPopover.addGifBtn, duration: 2000 });
  }, [toast, translationsForPopover]);

  const handleBookmarkPlaceholder = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setClientBookmarksCount(prev => prev + 1);
    toast({
      title: translationsForPopover.videoBookmarked,
      description: translationsForPopover.videoBookmarkedDesc,
      duration: 2000,
    });
  }, [toast, translationsForPopover]);

  const handleSoundPlaceholder = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: translationsForPopover.soundPage,
      description: translationsForPopover.soundPageDesc,
      duration: 2000,
    });
  }, [toast, translationsForPopover]);

  const handleAvatarClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsUserProfileOpen(true);
  }, []);
  
  const handleAvatarKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      setIsUserProfileOpen(true);
    }
  }, []);

  const handleVideoContainerClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, [role="dialog"], [data-radix-popover-content-wrapper], [data-radix-dialog-content]')) {
      return;
    }
    togglePlay();
  }, [togglePlay]);
  
  const stopPropagation = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
  }, []);
  
  const handleCommentSheetOpen = useCallback((open: boolean) => {
    setIsCommentSheetOpen(open);
    if (!open) {
      setVisibleComments(COMMENTS_PER_PAGE); // Reset on close
    }
  }, []);

  const handleOpenComments = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsCommentSheetOpen(true);
  }

  return (
    <>
      <div className="snap-start w-full h-svh bg-black flex items-center justify-center">
        <div
          className="relative w-full h-full bg-background rounded-none shadow-xl overflow-hidden flex flex-col justify-end group"
          onClick={handleVideoContainerClick}
        >
          <video
            ref={videoRef}
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover cursor-pointer"
            poster={video.thumbnailUrl}
            data-ai-hint="short video social"
            src={video.videoUrl}
          >
              Your browser does not support the video tag.
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

          {/* Trending Overlay */}
          {video.isTrending && (
            <div className="absolute top-20 left-4 z-20 animate-in fade-in slide-in-from-left duration-700">
              <div className="bg-accent/90 backdrop-blur-sm text-accent-foreground px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                <Flame className="h-4 w-4 fill-current animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">{translationsForPopover.trendingNow}</span>
              </div>
            </div>
          )}

          {showPlayPauseButton && (
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <Button
                variant="ghost"
                size="icon"
                onClick={togglePlay}
                className="text-white bg-black/40 hover:bg-black/50 rounded-full p-4 h-16 w-16 pointer-events-auto"
                aria-label={isPlaying ? translationsForPopover.pause : translationsForPopover.play}
              >
                {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
              </Button>
            </div>
          )}

          <div className="relative z-10 flex h-full w-full justify-between items-end p-3 sm:p-4 text-white">
            <div className="flex flex-col justify-end w-full sm:w-5/6 md:w-3/4 self-end mb-20 sm:mb-16">
              <div
                className="flex items-center space-x-2 rtl:space-x-reverse mb-2 cursor-pointer"
                onClick={handleAvatarClick}
                onKeyDown={handleAvatarKeyDown}
                tabIndex={0}
                role="button"
                aria-label={`${translationsForPopover.viewProfile} ${video.user.name}`}
              >
                <span className="font-bold text-sm drop-shadow hover:underline">
                  @{video.user.username}
                </span>
                {video.user.isVerified && <VerifiedBadgeIcon className="h-3.5 w-3.5" />}
                {video.createdAt && formattedDate && (
                  <>
                    <span className="text-white/70 mx-1">·</span>
                    <span className="text-xs text-white/70 drop-shadow">
                      {formattedDate}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs leading-snug drop-shadow mb-2 max-lines-3">
                {video.caption}
              </p>
              {video.musicTitle && (
                <div 
                  className="flex items-center space-x-2 rtl:space-x-reverse text-xs drop-shadow cursor-pointer"
                  onClick={handleSoundPlaceholder}
                >
                  <Music2 className="h-3.5 w-3.5" />
                  <div className="w-48 overflow-hidden">
                    <p className="whitespace-nowrap animate-[marquee_8s_linear_infinite]">{video.musicTitle}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center space-y-3 mb-20 sm:mb-16">
              <div className="relative">
                <Button
                    size="icon"
                    className="h-12 w-12 rounded-full border-2 shadow-md border-white bg-gray-900"
                    onClick={handleAvatarClick}
                    aria-label={`${translationsForPopover.viewProfile} ${video.user.name}`}
                >
                    <Avatar className="h-full w-full">
                        <AvatarImage src={video.user.avatarUrl} alt={video.user.name} data-ai-hint="profile avatar"/>
                        <AvatarFallback>{video.user.name.substring(0, 1)}</AvatarFallback>
                    </Avatar>
                </Button>
                {video.user.id !== loggedInUserId && (
                  <Button
                      size="icon"
                      className={cn(
                          "absolute -bottom-2 left-1/2 -translate-x-1/2 h-6 w-6 p-0 rounded-full shadow-md flex items-center justify-center",
                          "bg-primary text-primary-foreground"
                      )}
                      onClick={(e) => { e.stopPropagation(); handleFollowToggle(); }}
                      aria-label={isFollowingCreator ? translationsForPopover.unfollowUser : translationsForPopover.followUser}
                  >
                      {isFollowingCreator ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </Button>
                )}
              </div>

              <ActionButton
                icon={<HeartIcon className={cn("w-7 h-7", currentlyLiked && "text-red-500 fill-current")} />}
                label={currentlyLiked ? translationsForPopover.liked : translationsForPopover.like}
                onClick={handleToggleLike}
                count={displayLikes}
              />
              
              <Sheet open={isCommentSheetOpen} onOpenChange={handleCommentSheetOpen}>
                  <SheetContent
                    side="bottom"
                    className="h-3/4 p-0 bg-card/90 backdrop-blur-lg border-t border-border/50 rounded-t-2xl shadow-2xl flex flex-col"
                    onClick={(e) => stopPropagation(e)}
                  >
                     <SheetHeader className="flex-shrink-0 p-4 border-b border-border/50 text-center relative">
                        <SheetTitle className="text-sm font-semibold text-foreground">
                            {translationsForPopover.commentsTitle.replace('{count}', formatCount(video.commentsData?.length || 0))}
                        </SheetTitle>
                     </SheetHeader>
                     <ScrollArea className="flex-1 min-h-0">
                        <div className="p-4 space-y-4">
                            {(video.commentsData && video.commentsData.length > 0) ? (
                              <>
                                {video.commentsData.slice(0, visibleComments).map(comment => (
                                    <CommentItem key={comment.id} comment={comment} currentLanguage={currentLanguage} />
                                ))}
                                {visibleComments < video.commentsData.length && (
                                  <div className="text-center pt-2">
                                    <Button variant="link" className="text-muted-foreground h-auto p-0 text-xs" onClick={() => setVisibleComments(prev => prev + COMMENTS_PER_PAGE)}>
                                      <ChevronsDown className="w-3.5 h-3.5 mr-1" />
                                      {translationsForPopover.loadMoreComments} ({video.commentsData.length - visibleComments})
                                    </Button>
                                  </div>
                                )}
                              </>
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <MessageCircleMore className="mx-auto h-12 w-12 mb-4 text-primary" />
                                    <p>{translationsForPopover.noComments}</p>
                                </div>
                            )}
                        </div>
                     </ScrollArea>
                     <div className="flex-shrink-0 grid gap-2 p-3 border-t border-border/50 bg-card">
                      <div className="flex items-center gap-2">
                          <Textarea
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder={translationsForPopover.commentPlaceholder}
                            className="flex-1 min-h-[40px] h-10 bg-background/70 text-foreground placeholder:text-muted-foreground resize-none"
                            aria-label="Comment input field"
                            rows={1}
                          />
                           <Button onClick={handlePostComment} disabled={!commentText.trim()} size="icon" className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 w-10">
                                <TelegramIcon className="h-5 w-5"/>
                            </Button>
                      </div>
                    </div>
                  </SheetContent>
                  <ActionButton
                    icon={<MessageCircleMore className="h-7 w-7" />}
                    label={translationsForPopover.comment}
                    onClick={handleOpenComments}
                    count={video.comments}
                  />
              </Sheet>

              <ActionButton
                icon={<Bookmark className="h-7 w-7" />}
                label={translationsForPopover.bookmark}
                onClick={handleBookmarkPlaceholder}
                count={clientBookmarksCount}
              />

              <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
                <PopoverTrigger asChild>
                   <ActionButton
                      icon={<Share2 className="h-7 w-7" />}
                      label={translationsForPopover.exploreAndShare}
                      onClick={(e) => e.stopPropagation()}
                      count={video.shares}
                    />
                </PopoverTrigger>
                <PopoverContent side="top" align="center" className="w-48 p-2 bg-background/80 backdrop-blur-md border-border shadow-xl rounded-lg" onClick={(e) => stopPropagation(e)}>
                  <ScrollArea className="h-48">
                    <div className="flex flex-col space-y-1 p-1">
                      <Button variant="ghost" size="sm" onClick={() => handleSocialShare('generic')} className="justify-start text-foreground hover:bg-muted/50"><Share2 className="mr-2 h-3.5 w-3.5" /> {translationsForPopover.shareGeneric}</Button>
                      <Button variant="ghost" size="sm" onClick={handleCopyLink} className="justify-start text-foreground hover:bg-muted/50"><Copy className="mr-2 h-3.5 w-3.5" /> {translationsForPopover.copyLinkBtn}</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleSocialShare('whatsapp')} className="justify-start text-foreground hover:bg-muted/50"><WhatsappIcon className="mr-2 h-3.5 w-3.5" /> WhatsApp</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleSocialShare('twitter')} className="justify-start text-foreground hover:bg-muted/50"><Twitter className="mr-2 h-3.5 w-3.5" /> Twitter</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleSocialShare('facebook')} className="justify-start text-foreground hover:bg-muted/50"><Facebook className="mr-2 h-3.5 w-3.5" /> Facebook</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleSocialShare('telegram')} className="justify-start text-foreground hover:bg-muted/50"><TelegramIcon className="mr-2 h-3.5 w-3.5" /> {translationsForPopover.shareTelegram}</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleSocialShare('youtube')} className="justify-start text-foreground hover:bg-muted/50"><Youtube className="mr-2 h-3.5 w-3.5" /> {translationsForPopover.shareYoutube}</Button>
                    </div>
                  </ScrollArea>
                </PopoverContent>
              </Popover>
              
              <button
                className="mt-4 p-1 rounded-full bg-black/50 animate-[spin_6s_linear_infinite]"
                onClick={handleSoundPlaceholder}
                aria-label={translationsForPopover.viewSoundDetails}
              >
                  <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center border-2 border-gray-700">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={video.user.avatarUrl} alt="sound creator" />
                      </Avatar>
                  </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      {isUserProfileOpen && video.user && (
          <UserProfileDialog
              isOpen={isUserProfileOpen}
              onOpenChange={setIsUserProfileOpen}
              user={video.user}
              currentLanguage={currentLanguage}
          />
      )}
       <style jsx>{`
        .max-lines-3 {
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </>
  );
}
