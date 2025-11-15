
"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useToast } from "@/hooks/use-toast";
import type { LiveStream, LiveGift, GiftAnimation, User } from '@/lib/types';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Eye, User as UserIcon, X as XIcon, Heart, Gift, Share2, Hand, Copy, Twitter, Facebook, MessageSquare as WhatsappIcon, Users, Youtube, Send as TelegramIcon, Check, Plus } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cn, formatCount } from '@/lib/utils';
import { VerifiedBadgeIcon } from '@/components/ui/VerifiedBadgeIcon';
import { GuestRequestPanel } from './GuestRequestPanel';
import { GiftAnimationOverlay } from './GiftAnimationOverlay';
import { VideoGiftPopover } from '../video/VideoGiftPopover';
import { ScrollArea } from '../ui/scroll-area';
import { useUserActions } from '@/context/UserActionsContext';
import { UserProfileDialog } from '../profile/UserProfileDialog';

interface LiveStreamPlayerProps {
  stream: LiveStream;
  currentLanguage: 'ar' | 'en';
  onClose?: () => void;
}

const livePlayerTranslations = {
  follow: { en: 'Follow', ar: 'متابعة' },
  following: { en: 'Following', ar: 'تتابع' },
  addComment: { en: 'Add comment...', ar: 'أضف تعليق...' },
  commentSent: { en: 'Comment sent (demo)', ar: 'تم إرسال التعليق (تجريبي)' },
  shared: { en: 'Live stream shared (demo)', ar: 'تمت مشاركة البث (تجريبي)' },
  copyLink: { en: 'Copy Link', ar: 'نسخ الرابط' },
  inviteFollowers: { en: 'Invite Followers', ar: 'دعوة المتابعين' },
  followersInvited: { en: 'Followers Invited (Demo)', ar: 'تم دعوة المتابعين (تجريبي)' },
  followersInvitedDesc: { en: 'A notification has been sent to your followers.', ar: 'تم إرسال إشعار إلى متابعيك.' },
  linkCopiedTitle: { en: 'Link Copied!', ar: 'تم نسخ الرابط!' },
  linkCopiedDesc: { en: 'Live stream link copied to your clipboard.', ar: 'تم نسخ رابط البث المباشر إلى الحافظة.' },
  shareGeneric: { en: 'Share...', ar: 'مشاركة...' },
  shareTelegram: { en: 'Telegram', ar: 'تيليجرام' },
  shareYoutube: { en: 'YouTube', ar: 'يوتيوب' },
};

const liveGiftTranslations = {
  gifts: { en: 'Gifts', ar: 'الهدايا' },
  sendGift: { en: 'Send Gift', ar: 'إرسال هدية' },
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
};

// Mock comments for the live stream
const mockComments = [
    { user: "UserA", text: "Wow, amazing!" },
    { user: "UserB", text: "Where is this?" },
    { user: "UserC", text: "Love this stream! ❤️" },
    { user: "UserD", text: "Hello from Germany!" },
    { user: "UserE", text: "Keep it up!" },
];

const getGridLayout = (hostCount: number) => {
    switch (hostCount) {
        case 2: return 'grid-cols-2 grid-rows-1';
        case 3:
        case 4: return 'grid-cols-2 grid-rows-2';
        default: return 'grid-cols-1 grid-rows-1';
    }
};
const placeholderVideoUrl = "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4";

interface FloatingHeart {
  id: number;
  style: React.CSSProperties;
}

export function LiveStreamPlayer({ stream, currentLanguage, onClose }: LiveStreamPlayerProps) {
  const { toast } = useToast();
  const { isFollowing, toggleFollow } = useUserActions();
  const [comment, setComment] = useState('');
  const [liveComments, setLiveComments] = useState<typeof mockComments>([]);
  const [viewers, setViewers] = useState(stream.viewers);
  const [likeCount, setLikeCount] = useState(0);
  const [isGuestPanelOpen, setIsGuestPanelOpen] = useState(false);
  const [isGiftSheetOpen, setIsGiftSheetOpen] = useState(false);
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false);
  const [userHCoins, setUserHCoins] = useState(2500000); // Mock user H Koin balance
  const [giftAnimations, setGiftAnimations] = useState<GiftAnimation[]>([]);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const [isProfileDialogOpen, setProfileDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const primaryHost = stream.hosts[0];
  const isFollowingPrimaryHost = isFollowing(primaryHost.id);
  const hostCount = stream.hosts.length;
  const stopPropagation = useCallback((e: React.MouseEvent | React.TouchEvent) => e.stopPropagation(), []);

  const handleFollow = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFollow(primaryHost.id);
    const translations = livePlayerTranslations;
    toast({
        title: isFollowingPrimaryHost ? translations.following[currentLanguage] : translations.follow[currentLanguage],
        description: `${isFollowingPrimaryHost ? 'Unfollowed' : 'Now following'} ${primaryHost.name}.`,
        duration: 2000,
    });
  }, [toggleFollow, primaryHost.id, isFollowingPrimaryHost, toast, currentLanguage]);

  const handleSendComment = useCallback(() => {
    if (!comment.trim()) return;
    toast({ title: livePlayerTranslations.commentSent[currentLanguage], description: comment });
    setLiveComments(prev => [...prev.slice(-10), { user: "You", text: comment }]);
    setComment('');
  }, [comment, toast, currentLanguage]);
  
  const handleInviteFollowers = useCallback(() => {
    toast({
      title: livePlayerTranslations.followersInvited[currentLanguage],
      description: livePlayerTranslations.followersInvitedDesc[currentLanguage],
    });
    setIsSharePopoverOpen(false);
  }, [toast, currentLanguage]);

  const handleCopyLink = useCallback(() => {
    const liveUrl = `${window.location.origin}/live/${stream.id}`;
    navigator.clipboard.writeText(liveUrl).then(() => {
        toast({
            title: livePlayerTranslations.linkCopiedTitle[currentLanguage],
            description: livePlayerTranslations.linkCopiedDesc[currentLanguage],
        });
        setIsSharePopoverOpen(false);
    });
  }, [stream.id, toast, currentLanguage]);

  const handleSocialShare = useCallback((platform: 'twitter' | 'facebook' | 'whatsapp' | 'telegram' | 'youtube' | 'generic') => {
    const liveUrl = `${window.location.origin}/live/${stream.id}`;
    const text = encodeURIComponent(`Watch ${primaryHost.name}'s LIVE on TikNok!`);
    const urlOnly = encodeURIComponent(liveUrl);
    let shareUrl = '';

    switch (platform) {
      case 'twitter': shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${urlOnly}`; break;
      case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${urlOnly}`; break;
      case 'whatsapp': shareUrl = `https://api.whatsapp.com/send?text=${text}%20${urlOnly}`; break;
      case 'telegram': shareUrl = `https://t.me/share/url?url=${urlOnly}&text=${text}`; break;
      case 'youtube': // No direct share URL, can link to a community post page if available
        toast({ title: 'Sharing to YouTube not directly supported', description: 'Please copy the link to share on YouTube.' });
        return;
      case 'generic':
        if (navigator.share) {
          navigator.share({
            title: `Watch ${primaryHost.name}'s LIVE!`,
            text: `Watch ${primaryHost.name}'s LIVE on TikNok!`,
            url: liveUrl,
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
  }, [stream.id, primaryHost.name, toast]);

  const handleSendGift = useCallback((gift: LiveGift, quantity: number) => {
    const totalCost = gift.priceHCoins * quantity;
    if (userHCoins < totalCost) {
        toast({
            variant: 'destructive',
            title: 'Insufficient Balance',
            description: 'You do not have enough H Koins to send this gift. Please recharge.',
        });
        return;
    }
    setUserHCoins(prev => prev - totalCost);
    
    const newAnimation: GiftAnimation = {
      id: `${gift.id}-${Date.now()}-${Math.random()}`,
      gift,
      quantity,
    };

    setGiftAnimations(prev => [...prev, newAnimation]);
    setIsGiftSheetOpen(false);
  }, [userHCoins, toast]);

  const handleAnimationComplete = useCallback((animationId: string) => {
      setGiftAnimations(prev => prev.filter(anim => anim.id !== animationId));
  }, []);

  const handleShowProfile = (user: User) => {
    setSelectedUser(user);
    setProfileDialogOpen(true);
  };
  
  useEffect(() => {
    // Simulate live comments and viewer changes
    setLikeCount(Math.floor(Math.random() * 500) + 100);

    const commentInterval = setInterval(() => {
      setLiveComments(prev => [...prev.slice(-10), mockComments[Math.floor(Math.random() * mockComments.length)]]);
    }, Math.random() * 3000 + 2000);

    const viewerInterval = setInterval(() => {
      setViewers(prev => Math.max(1, prev + Math.floor(Math.random() * 11) - 5));
    }, 5000);
    
    const likeInterval = setInterval(() => {
      if (Math.random() > 0.5) { // Simulate likes from other viewers
          setLikeCount(prev => prev + Math.floor(Math.random() * 5));
      }
    }, 2000);

    return () => {
        clearInterval(commentInterval);
        clearInterval(viewerInterval);
        clearInterval(likeInterval);
    };
  }, []);

  const gridLayout = getGridLayout(hostCount);

  const translationsForPopover = Object.keys(liveGiftTranslations).reduce((acc: Record<string, string>, key) => {
    const translationKey = key as keyof typeof liveGiftTranslations;
    acc[translationKey] = liveGiftTranslations[translationKey][currentLanguage];
    return acc;
  }, {});

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  const handleHeartClick = useCallback(() => {
    setLikeCount(prev => prev + 1);
    const newHeart: FloatingHeart = {
      id: Date.now() + Math.random(),
      style: {
        right: `${Math.random() * 15 + 5}%`, // Position from right
        animationDuration: `${Math.random() * 1 + 2}s`, // Duration 2s to 3s
        animationDelay: `${Math.random() * 0.2}s`, // Slight delay
      }
    };
    setFloatingHearts(prev => [...prev, newHeart]);

    // Remove the heart after animation finishes
    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h.id !== newHeart.id));
    }, 3200); // A bit longer than max animation duration
  }, []);

  return (
    <>
      <div className="relative w-full h-full bg-black snap-center" onClick={(e) => { e.currentTarget.querySelector('input')?.focus(); }}>
        
        <div className={`absolute inset-0 w-full h-full grid ${gridLayout} gap-0.5 bg-black`}>
          {stream.hosts.map((host, index) => (
            <div key={host.id} className="relative w-full h-full bg-background overflow-hidden">
                <video
                    key={placeholderVideoUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                    poster={index === 0 ? stream.thumbnailUrl : host.avatarUrl.replace('128x128', '450x800')}
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src={placeholderVideoUrl} type="video/mp4" />
                </video>
              <div className="absolute bottom-2 right-2 flex items-center gap-2 bg-black/40 backdrop-blur-sm p-1.5 rounded-lg">
                  <Avatar className="h-6 w-6 border-2 border-primary">
                      <AvatarImage src={host.avatarUrl} alt={host.name} />
                      <AvatarFallback>{host.name.substring(0,1)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                      <div className="flex items-center gap-1">
                          <p className="text-white text-xs font-semibold">{host.name}</p>
                          {host.isVerified && <VerifiedBadgeIcon className="h-3 w-3 shrink-0" />}
                      </div>
                      <p className="text-white/70 text-[10px]">@{host.username}</p>
                  </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />
        
        <div className="absolute inset-0 z-[300] pointer-events-none">
          <GiftAnimationOverlay animations={giftAnimations} onAnimationComplete={handleAnimationComplete} />
        </div>

        {/* Floating Hearts Overlay */}
        <div className="absolute bottom-20 right-0 h-1/2 w-1/4 pointer-events-none z-20">
          {floatingHearts.map(heart => (
            <Heart
              key={heart.id}
              className="absolute bottom-0 text-red-500 animate-float-up"
              style={heart.style}
              fill="currentColor"
              size={Math.random() * 16 + 16} // Size 16px to 32px
            />
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4 z-20 flex items-center justify-between text-white bg-gradient-to-b from-black/50 to-transparent">
            <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm pr-2 rounded-full hover:bg-black/50 transition-colors">
                <button
                    onClick={() => handleShowProfile(primaryHost)}
                    className="flex items-center gap-3 p-2 rounded-full cursor-pointer"
                >
                    <Avatar className="h-9 w-9 border-2 border-primary">
                        <AvatarImage src={primaryHost.avatarUrl} alt={primaryHost.name} />
                        <AvatarFallback><UserIcon size={16} /></AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold truncate">{primaryHost.name}</p>
                            {primaryHost.isVerified && <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0" />}
                        </div>
                        <p className="text-[11px] text-white/80 truncate">@{primaryHost.username}</p>
                    </div>
                </button>
                {hostCount === 1 && (
                    <Button size="sm" onClick={handleFollow} className={cn("h-7 px-3 text-xs rounded-full", isFollowingPrimaryHost ? 'bg-white/20' : 'bg-primary text-primary-foreground')}>
                        {isFollowingPrimaryHost ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </Button>
                )}
            </div>
          <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs">
                <Eye size={14} />
                <span>{formatCount(viewers)}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs">
                <Heart size={13} fill="currentColor" className="text-red-500"/>
                <span>{formatCount(likeCount)}</span>
              </div>
              <Button variant="ghost" size="icon" className="bg-black/30 backdrop-blur-sm rounded-full text-white h-9 w-9" onClick={handleClose}>
                  <XIcon size={18}/>
              </Button>
          </div>
        </div>

        {/* Mock Comments */}
        <div className="absolute bottom-20 left-4 right-4 h-1/3 max-h-56 z-10 overflow-hidden pointer-events-none mask-image-b">
            <div className="flex flex-col-reverse gap-2 h-full overflow-y-scroll scrollbar-hide">
                {liveComments.map((c, i) => (
                    <div key={i} className="bg-black/20 backdrop-blur-sm p-2 rounded-lg text-xs w-fit max-w-[80%] animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <span className="font-bold text-primary/90 mr-1.5">{c.user}:</span>
                        <span className="text-white/90">{c.text}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-20 flex items-center gap-2 bg-gradient-to-t from-black/50 to-transparent">
          <div className="flex-1">
            <Input 
                placeholder={livePlayerTranslations.addComment[currentLanguage]} 
                className="w-full bg-black/30 text-white placeholder:text-white/60 border-white/30 h-10 rounded-full"
                value={comment}
                onChange={e => setComment(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleSendComment() }}
            />
          </div>
          {stream.guestRequests && stream.guestRequests.length > 0 && (
            <Button variant="ghost" size="icon" className="relative bg-black/30 backdrop-blur-sm rounded-full h-10 w-10 text-white" onClick={() => setIsGuestPanelOpen(true)}>
                <Hand size={20}/>
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {stream.guestRequests.length}
                </span>
            </Button>
          )}
          <Sheet open={isGiftSheetOpen} onOpenChange={setIsGiftSheetOpen}>
            <SheetContent
              side="bottom"
              className="w-full h-full max-w-full max-h-full p-0 bg-card/80 backdrop-blur-lg border-t border-border/50 rounded-t-lg shadow-2xl flex flex-col"
              onClick={(e) => stopPropagation(e)}
              onTouchStart={(e) => stopPropagation(e)}
            >
              <SheetHeader className="sr-only">
                  <SheetTitle>{liveGiftTranslations.gifts[currentLanguage]}</SheetTitle>
                  <SheetDescription>{liveGiftTranslations.sendGift[currentLanguage]}</SheetDescription>
              </SheetHeader>
              <ScrollArea className="flex-1">
                <VideoGiftPopover
                    userBalanceHCoins={userHCoins}
                    currentLanguage={currentLanguage}
                    translations={translationsForPopover}
                    onClose={() => setIsGiftSheetOpen(false)}
                    onSendGift={handleSendGift}
                />
              </ScrollArea>
            </SheetContent>
            <Button variant="ghost" size="icon" className="bg-black/30 backdrop-blur-sm rounded-full h-10 w-10 text-white" onClick={() => setIsGiftSheetOpen(true)}>
                <Gift size={20}/>
            </Button>
          </Sheet>
          <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="bg-black/30 backdrop-blur-sm rounded-full h-10 w-10 text-white">
                  <Share2 size={20}/>
              </Button>
            </PopoverTrigger>
            <PopoverContent side="top" align="end" className="w-48 p-2 bg-background/80 backdrop-blur-md border-border shadow-xl rounded-lg" onClick={(e) => stopPropagation(e)}>
              <ScrollArea className="h-48">
                <div className="flex flex-col space-y-1 p-1">
                  <Button variant="ghost" size="sm" onClick={() => handleSocialShare('generic')} className="justify-start text-foreground hover:bg-muted/50"><Share2 className="mr-2 h-3.5 w-3.5" /> {livePlayerTranslations.shareGeneric[currentLanguage]}</Button>
                  <Button variant="ghost" size="sm" onClick={handleCopyLink} className="justify-start text-foreground hover:bg-muted/50"><Copy className="mr-2 h-3.5 w-3.5" /> {livePlayerTranslations.copyLink[currentLanguage]}</Button>
                  <Button variant="ghost" size="sm" onClick={() => handleSocialShare('whatsapp')} className="justify-start text-foreground hover:bg-muted/50"><WhatsappIcon className="mr-2 h-3.5 w-3.5" /> WhatsApp</Button>
                  <Button variant="ghost" size="sm" onClick={() => handleSocialShare('twitter')} className="justify-start text-foreground hover:bg-muted/50"><Twitter className="mr-2 h-3.5 w-3.5" /> Twitter</Button>
                  <Button variant="ghost" size="sm" onClick={() => handleSocialShare('facebook')} className="justify-start text-foreground hover:bg-muted/50"><Facebook className="mr-2 h-3.5 w-3.5" /> Facebook</Button>
                  <Button variant="ghost" size="sm" onClick={() => handleSocialShare('telegram')} className="justify-start text-foreground hover:bg-muted/50"><TelegramIcon className="mr-2 h-3.5 w-3.5" /> {livePlayerTranslations.shareTelegram[currentLanguage]}</Button>
                  <Button variant="ghost" size="sm" onClick={() => handleSocialShare('youtube')} className="justify-start text-foreground hover:bg-muted/50"><Youtube className="mr-2 h-3.5 w-3.5" /> {livePlayerTranslations.shareYoutube[currentLanguage]}</Button>
                </div>
              </ScrollArea>
            </PopoverContent>
          </Popover>
          <Button variant="ghost" size="icon" className="bg-black/30 backdrop-blur-sm rounded-full h-10 w-10 text-white" onClick={handleHeartClick}>
              <Heart size={20} className="text-red-500"/>
          </Button>
        </div>
          <style jsx>{`
              .mask-image-b {
                  mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 100%);
                  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 100%);
              }
          `}</style>
      </div>
      <GuestRequestPanel 
        isOpen={isGuestPanelOpen}
        onOpenChange={setIsGuestPanelOpen}
        requests={stream.guestRequests || []}
      />
      {selectedUser && (
        <UserProfileDialog 
            isOpen={isProfileDialogOpen}
            onOpenChange={setProfileDialogOpen}
            user={selectedUser}
            currentLanguage={currentLanguage}
        />
      )}
    </>
  );
}
