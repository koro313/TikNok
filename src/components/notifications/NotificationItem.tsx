"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { arSA } from 'date-fns/locale';
import {
  UserPlus,
  Heart,
  Share2,
  Star,
  Link2,
  AtSign,
  MessageSquareReply,
  Send,
  Bell,
  FileCheck2,
  AlertTriangle,
} from 'lucide-react';

import type { Notification, NotificationType } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { VerifiedBadgeIcon } from '@/components/ui/VerifiedBadgeIcon';

interface NotificationItemProps {
  notification: Notification;
  currentLanguage?: 'ar' | 'en';
}

const getIconForType = (type: NotificationType): React.ReactNode => {
  const iconClass = "w-5 h-5 text-primary";
  switch (type) {
    case 'follow':
    case 'bot_follow':
      return <UserPlus className={iconClass} />;
    case 'like':
    case 'bot_like':
      return <Heart className={cn(iconClass, "text-red-500")} />;
    case 'share':
      return <Share2 className={iconClass} />;
    case 'explore_feature':
      return <Star className={cn(iconClass, "text-yellow-500")} />;
    case 'link_copied':
      return <Link2 className={iconClass} />;
    case 'mention':
      return <AtSign className={iconClass} />;
    case 'reply':
    case 'bot_comment':
      return <MessageSquareReply className={iconClass} />;
    case 'direct_message':
      return <Send className={iconClass} />;
    case 'app_update':
      return <Bell className={cn(iconClass, "text-blue-500")} />;
    case 'report_status':
      return <FileCheck2 className={cn(iconClass, "text-green-500")} />;
    case 'community_warning':
      return <AlertTriangle className={cn(iconClass, "text-orange-500")} />;
    default:
      return <Bell className={iconClass} />;
  }
};

export function NotificationItem({ notification: initialNotification, currentLanguage = 'ar' }: NotificationItemProps) {
  const [notification, setNotification] = useState(initialNotification);
  const { toast } = useToast();

  const formattedTimestamp = formatDistanceToNow(new Date(notification.timestamp), {
    addSuffix: true,
    locale: currentLanguage === 'ar' ? arSA : undefined,
  });

  const handleInteraction = () => {
    if (!notification.isRead) {
      setNotification(prev => ({ ...prev, isRead: true }));
    }
    if (!notification.link) {
      toast({
        title: currentLanguage === 'ar' ? 'تم تحديد الإشعار' : 'Notification Selected',
        description: currentLanguage === 'ar' ? 'لا يوجد إجراء مرتبط بهذا الإشعار.' : 'No specific action for this notification.',
      });
    }
  };
  
  const renderInnerContent = (isWrapperLink: boolean = false) => (
    <>
      <div className="flex-shrink-0 mt-1 relative">
        {getIconForType(notification.type)}
        {!notification.isRead && (
          <span className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-2.5 h-2.5 bg-accent rounded-full border-2 border-background" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
          {notification.user && (
            <Avatar className="h-8 w-8 border border-border">
              <AvatarImage src={notification.user.avatarUrl} alt={notification.user.name} data-ai-hint="profile avatar small" />
              <AvatarFallback>{notification.user.name.substring(0, 1)}</AvatarFallback>
            </Avatar>
          )}
          <div className="text-sm text-foreground font-medium leading-tight break-words" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            {notification.user ? (
              <>
                {isWrapperLink ? (
                  <span className="font-semibold text-primary">
                    {notification.user.name}
                  </span>
                ) : (
                  <Link href={`/profile?userId=${notification.user.id}`} className="font-semibold text-primary hover:underline" onClick={(e) => e.stopPropagation()}>
                    {notification.user.name}
                  </Link>
                )}
                {notification.user.isVerified && (
                  <VerifiedBadgeIcon className="inline-block h-3.5 w-3.5 mx-0.5" />
                )}
                {' '}
              </>
            ) : notification.actorName ? (
              <>
                <span className="font-semibold text-primary">{notification.actorName}</span>
                {' '}
              </>
            ) : null}
            {notification.message}
          </div>
        </div>

        {notification.contentPreview && (
          <p className="text-xs text-muted-foreground italic px-2 py-1 bg-muted/50 rounded-md my-1.5 break-words" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            "{notification.contentPreview}"
          </p>
        )}
        {notification.targetContent && !notification.contentPreview && (
           <p className="text-xs text-muted-foreground mt-0.5 mb-1.5 break-words" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            {notification.targetContent}
          </p>
        )}

        <p className="text-xs text-muted-foreground">{formattedTimestamp}</p>
      </div>

      {notification.videoThumbnailUrl && (
        <div className="flex-shrink-0 ml-3 rtl:mr-3">
          <Image
            src={notification.videoThumbnailUrl}
            alt={currentLanguage === 'ar' ? "صورة مصغرة للفيديو" : "Video thumbnail"}
            width={48}
            height={64}
            className="rounded object-cover aspect-[3/4] border border-border"
            data-ai-hint="video thumbnail notification"
          />
        </div>
      )}
       {(!notification.videoThumbnailUrl && (notification.type === 'app_update' || notification.type === 'report_status' || notification.type === 'community_warning')) && (
        <div className="flex-shrink-0 ml-3 rtl:mr-3 self-center">
          {notification.type === 'app_update' && <Bell className="w-8 h-8 text-muted-foreground/70" />}
          {notification.type === 'report_status' && <FileCheck2 className="w-8 h-8 text-muted-foreground/70" />}
          {notification.type === 'community_warning' && <AlertTriangle className="w-8 h-8 text-muted-foreground/70" />}
        </div>
      )}
    </>
  );

  const wrapperClassName = cn(
    "flex items-start space-x-3 rtl:space-x-reverse p-4 border-b border-border transition-colors duration-200",
    !notification.isRead ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-muted/50",
    "text-current no-underline cursor-pointer" 
  );

  const commonInteractionProps = {
    onClick: handleInteraction,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleInteraction();
        if (!(e.currentTarget instanceof HTMLAnchorElement) && !(e.currentTarget instanceof HTMLButtonElement) && e.currentTarget.getAttribute('role') === 'link') {
        } else if (e.currentTarget instanceof HTMLElement && e.currentTarget.getAttribute('role') === 'button') {
        }
      }
    },
    role: "button", 
    tabIndex: 0,
    "aria-label": currentLanguage === 'ar' ? `إشعار: ${notification.message}` : `Notification: ${notification.message}`,
  };
  

  if (notification.link) {
    const isExternal = notification.link.startsWith('http');
    if (isExternal) {
      return (
        <a
          href={notification.link}
          target="_blank"
          rel="noopener noreferrer"
          className={wrapperClassName}
          {...commonInteractionProps}
        >
          {renderInnerContent(true)}
        </a>
      );
    } else {
      return (
        <Link
          href={notification.link}
          className={wrapperClassName}
          onClick={commonInteractionProps.onClick}
          onKeyDown={commonInteractionProps.onKeyDown}
          role={commonInteractionProps.role}
          tabIndex={commonInteractionProps.tabIndex}
          aria-label={commonInteractionProps['aria-label']}
        >
          {renderInnerContent(true)}
        </Link>
      );
    }
  }

  return (
    <div
      className={wrapperClassName}
      {...commonInteractionProps}
    >
      {renderInnerContent(false)}
    </div>
  );
}
