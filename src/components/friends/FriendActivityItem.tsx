"use client";

import React, { useCallback, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { arSA } from 'date-fns/locale';
import { AtSign, UserPlus, Video as VideoIconLucide } from 'lucide-react';

import type { FriendActivity } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { VerifiedBadgeIcon } from '@/components/ui/VerifiedBadgeIcon';
import { Skeleton } from '../ui/skeleton';

interface FriendActivityItemProps {
  activity: FriendActivity;
  currentLanguage?: 'ar' | 'en';
}

// Define translations directly in the component for simplicity or pass them as props
const activityTranslations = {
  postedVideo: { en: "posted a new video", ar: "نشر فيديو جديد" },
  mentionedYou: { en: "mentioned you", ar: "ذكرك" },
  followedSomeone: { en: "started following", ar: "بدأ بمتابعة" },
  onVideo: { en: "on video", ar: "على فيديو"},
  viewProfile: { en: "View profile", ar: "عرض الملف الشخصي" },
  viewVideo: { en: "View video", ar: "مشاهدة الفيديو" },
};

// Client-side only component to format dates and avoid hydration mismatch
const ClientFormattedTimestamp = ({ timestamp, lang }: { timestamp: string, lang: 'ar' | 'en' }) => {
    const [formatted, setFormatted] = useState<string | null>(null);

    useEffect(() => {
        setFormatted(formatDistanceToNow(new Date(timestamp), {
            addSuffix: true,
            locale: lang === 'ar' ? arSA : undefined,
        }));
    }, [timestamp, lang]);

    if (!formatted) {
        return <Skeleton className="h-3 w-20" />;
    }

    return <>{formatted}</>;
};

export function FriendActivityItem({ activity, currentLanguage = 'ar' }: FriendActivityItemProps) {

  const actorNameWithBadge = (
    <>
      <span className="font-semibold text-primary">{activity.actorUser.name}</span>
      {activity.actorUser.isVerified && <VerifiedBadgeIcon className="inline-block h-3.5 w-3.5 ml-0.5 rtl:mr-0.5 rtl:ml-0" />}
    </>
  );

  let targetUserNameWithBadge: React.ReactNode = null;
  if (activity.targetUser) {
    targetUserNameWithBadge = (
      <>
        <span className="font-semibold text-accent">{activity.targetUser.name}</span>
        {activity.targetUser.isVerified && <VerifiedBadgeIcon className="inline-block h-3.5 w-3.5 ml-0.5 rtl:mr-0.5 rtl:ml-0" />}
      </>
    );
  }

  let messageContent: React.ReactNode;
  let icon: React.ReactNode;
  let contentPreview: React.ReactNode | null = null;

  switch (activity.type) {
    case 'posted_video':
      icon = <VideoIconLucide className="w-5 h-5 text-primary" />;
      messageContent = (
        <>
          {actorNameWithBadge} {activityTranslations.postedVideo[currentLanguage]}
          {activity.video && (
            <span className="text-muted-foreground text-sm block truncate">
              "{activity.video.caption.substring(0, 50)}{activity.video.caption.length > 50 ? '...' : ''}"
            </span>
          )}
        </>
      );
      if (activity.video?.thumbnailUrl) {
        contentPreview = (
          <Image
            src={activity.video.thumbnailUrl}
            alt={activity.video.caption || 'Video thumbnail'}
            width={60}
            height={80}
            className="rounded object-cover aspect-[3/4] border border-border"
            data-ai-hint="video thumbnail activity"
          />
        );
      }
      break;
    case 'mentioned_you':
      icon = <AtSign className="w-5 h-5 text-primary" />;
      messageContent = (
        <>
          {actorNameWithBadge} {activityTranslations.mentionedYou[currentLanguage]}
          {activity.commentSnippet && (
            <span className="text-muted-foreground text-sm block italic">
              "{activity.commentSnippet.substring(0,70)}{activity.commentSnippet.length > 70 ? '...' : ''}"
            </span>
          )}
          {activity.video && (
            <span className="text-xs text-muted-foreground block">
               {activityTranslations.onVideo[currentLanguage]}: "{activity.video.caption.substring(0,30)}{activity.video.caption.length > 30 ? '...' : ''}"
            </span>
          )}
        </>
      );
      if (activity.video?.thumbnailUrl) {
         contentPreview = (
          <Image
            src={activity.video.thumbnailUrl}
            alt={activity.video.caption || 'Video thumbnail'}
            width={60}
            height={80}
            className="rounded object-cover aspect-[3/4] border border-border"
            data-ai-hint="video thumbnail activity"
          />
        );
      }
      break;
    case 'followed_someone':
      icon = <UserPlus className="w-5 h-5 text-primary" />;
      messageContent = (
        <>
          {actorNameWithBadge} {activityTranslations.followedSomeone[currentLanguage]} {targetUserNameWithBadge && <>{' '}{targetUserNameWithBadge}</>}
        </>
      );
      if (activity.targetUser?.avatarUrl) {
        contentPreview = (
          <Avatar className="h-16 w-16 border-2 border-accent">
            <AvatarImage src={activity.targetUser.avatarUrl} alt={activity.targetUser.name} data-ai-hint="profile avatar small"/>
            <AvatarFallback>{activity.targetUser.name.substring(0, 1)}</AvatarFallback>
          </Avatar>
        );
      }
      break;
    default:
      messageContent = "New activity";
      icon = <UserPlus className="w-5 h-5 text-primary" />;
  }

  const WrapperComponent = activity.linkTo ? Link : 'div';
  const wrapperProps = activity.linkTo ? { href: activity.linkTo } : {};
  
  const ariaLabelText = currentLanguage === 'ar' ? 
    `نشاط من ${activity.actorUser.name}: ${activity.type === 'posted_video' ? 'نشر فيديو' : activity.type === 'mentioned_you' ? 'ذكرك' : 'تابع شخصًا'}` :
    `Activity from ${activity.actorUser.name}: ${activity.type}`;

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (activity.linkTo && e.currentTarget instanceof HTMLElement) {
         // Link component handles navigation itself
         // For div acting as link, we might need to programmatically navigate if needed elsewhere.
         // Here, Link handles it.
      }
    }
  }, [activity.linkTo]);

  return (
    <WrapperComponent
      {...wrapperProps}
      className={cn(
        "flex items-start space-x-3 rtl:space-x-reverse p-4 border-b border-border transition-colors duration-200 hover:bg-muted/50",
        "text-current no-underline cursor-pointer block"
      )}
      aria-label={ariaLabelText}
      role="link"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="flex-shrink-0 mt-1">
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={activity.actorUser.avatarUrl} alt={activity.actorUser.name} data-ai-hint="profile avatar"/>
            <AvatarFallback>{activity.actorUser.name.substring(0, 1)}</AvatarFallback>
          </Avatar>
          <div className="text-sm text-foreground leading-tight break-words">
            {messageContent}
          </div>
        </div>
        <div className="text-xs text-muted-foreground mt-1">
            <ClientFormattedTimestamp timestamp={activity.timestamp} lang={currentLanguage} />
        </div>
      </div>

      {contentPreview && (
        <div className="flex-shrink-0 ml-3 rtl:mr-3 self-center">
          {contentPreview}
        </div>
      )}
    </WrapperComponent>
  );
}
