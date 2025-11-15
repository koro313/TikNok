
"use client";

import React, { useCallback } from 'react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";
import { useUserActions } from '@/context/UserActionsContext';
import type { User } from '@/lib/types';
import { cn, formatCount } from '@/lib/utils';
import { VerifiedBadgeIcon } from '../ui/VerifiedBadgeIcon';
import { Check, Plus, User as UserIcon } from 'lucide-react';

interface UserProfileDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  user: User;
  currentLanguage?: 'ar' | 'en';
}

const dialogTranslations = {
  viewFullProfile: { en: 'View Full Profile', ar: 'عرض الملف الشخصي الكامل' },
  following: { en: "Following", ar: "يُتابِع" },
  followers: { en: "Followers", ar: "متابعون" },
  likes: { en: "Likes", ar: "إعجابات" },
  follow: { en: "Follow", ar: "متابعة" },
  unfollow: { en: "Unfollow", ar: "إلغاء المتابعة" },
  followedToastTitle: { en: "Now Following", ar: "تتابع الآن" },
  followedToastDesc: { en: "You are now following {userName}.", ar: "أنت تتابع الآن {userName}." },
  unfollowedToastTitle: { en: "Unfollowed", ar: "تم إلغاء المتابعة" },
  unfollowedToastDesc: { en: "You have unfollowed {userName}.", ar: "لقد ألغيت متابعة {userName}." },
};

export function UserProfileDialog({ isOpen, onOpenChange, user, currentLanguage = 'ar' }: UserProfileDialogProps) {
  const { toast } = useToast();
  const { isFollowing, toggleFollow } = useUserActions();
  const isFollowingUser = isFollowing(user.id);
  const loggedInUserId = 'user1';
  const isCurrentUser = user.id === loggedInUserId;

  const handleFollowToggle = useCallback(() => {
    toggleFollow(user.id);
    toast({
        title: !isFollowingUser ? dialogTranslations.followedToastTitle[currentLanguage] : dialogTranslations.unfollowedToastTitle[currentLanguage],
        description: (!isFollowingUser ? dialogTranslations.followedToastDesc[currentLanguage] : dialogTranslations.unfollowedToastDesc[currentLanguage]).replace('{userName}', user.name),
        duration: 3000,
    });
  }, [toast, user, isFollowingUser, toggleFollow, currentLanguage]);

  if (!user) return null;
  
  const profileLink = isCurrentUser ? '/profile/me' : `/profile/${user.username}`;


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm bg-card/90 backdrop-blur-lg text-card-foreground border-border shadow-xl rounded-lg" onClick={e => e.stopPropagation()}>
        <DialogHeader className="text-center items-center pt-4">
            <Avatar className="h-20 w-20 border-4 border-primary shadow-lg">
              <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar large" />
              <AvatarFallback className="text-3xl"><UserIcon /></AvatarFallback>
            </Avatar>
            <DialogTitle className="text-xl font-headline text-primary flex items-center gap-2 pt-2">
                {user.name}
                {user.isVerified && <VerifiedBadgeIcon className="h-4 w-4" />}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">@{user.username}</DialogDescription>
        </DialogHeader>
        
        <div className="flex justify-around text-center py-2">
            <div className="text-sm">
                <p className="font-bold text-foreground">{formatCount(user.following)}</p>
                <p className="text-muted-foreground">{dialogTranslations.following[currentLanguage]}</p>
            </div>
            <div className="text-sm">
                <p className="font-bold text-foreground">{formatCount(user.followers)}</p>
                <p className="text-muted-foreground">{dialogTranslations.followers[currentLanguage]}</p>
            </div>
            <div className="text-sm">
                <p className="font-bold text-foreground">{formatCount(user.totalLikes)}</p>
                <p className="text-muted-foreground">{dialogTranslations.likes[currentLanguage]}</p>
            </div>
        </div>

        {user.bio && (
            <div className="text-center text-xs text-muted-foreground bg-background/50 p-3 rounded-md max-h-24 overflow-y-auto">
                <p>{user.bio}</p>
            </div>
        )}
        
        <DialogFooter className="grid grid-cols-2 gap-2 pt-2">
            {!isCurrentUser && (
                <Button
                    onClick={handleFollowToggle}
                    className={cn(isFollowingUser ? "bg-muted text-muted-foreground hover:bg-muted/80" : "bg-primary text-primary-foreground hover:bg-primary/90")}
                >
                    {isFollowingUser ? <Check className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                    {isFollowingUser ? dialogTranslations.unfollow[currentLanguage] : dialogTranslations.follow[currentLanguage]}
                </Button>
            )}
            <Button variant="outline" asChild className={cn(isCurrentUser && "col-span-2")}>
                <Link href={profileLink}>{dialogTranslations.viewFullProfile[currentLanguage]}</Link>
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    