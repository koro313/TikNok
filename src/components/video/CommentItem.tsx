
'use client';

import React, { useState, useCallback, useEffect } from 'react';
import type { Comment } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageSquareReply, ChevronsDown } from 'lucide-react';
import { cn, formatCount } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNowStrict } from 'date-fns';
import { VerifiedBadgeIcon } from '../ui/VerifiedBadgeIcon';

interface CommentItemProps {
  comment: Comment;
  currentLanguage: 'ar' | 'en';
}

const commentTranslations = {
    ar: {
        reply: "رد",
        likedComment: "أعجبني التعليق",
        unlikedComment: "تم إلغاء الإعجاب بالتعليق",
        replyPlaceholder: "سيتم فتح واجهة الرد هنا.",
        viewReplies: "عرض الردود ({count})",
    },
    en: {
        reply: "Reply",
        likedComment: "Liked comment",
        unlikedComment: "Unliked comment",
        replyPlaceholder: "Reply interface would open here.",
        viewReplies: "View replies ({count})",
    }
}

export function CommentItem({ comment, currentLanguage }: CommentItemProps) {
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(comment.likes ?? 0);
  const isInitialMount = React.useRef(true);

  const handleToggleLike = useCallback(() => {
    setIsLiked(prevIsLiked => {
        const newIsLiked = !prevIsLiked;
        setLikeCount(currentCount => newIsLiked ? (currentCount ?? 0) + 1 : (currentCount || 0) - 1);
        return newIsLiked;
    });
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
    }
    const t = commentTranslations[currentLanguage];
    toast({
      title: isLiked ? t.likedComment : t.unlikedComment,
      duration: 1500,
    });
  }, [isLiked, toast, currentLanguage]);

  const handleReply = useCallback(() => {
    const t = commentTranslations[currentLanguage];
    toast({
        title: `${t.reply} (Demo)`,
        description: t.replyPlaceholder,
        duration: 2000,
    });
  }, [toast, currentLanguage]);

  const formattedTimestamp = formatDistanceToNowStrict(new Date(comment.timestamp))
    .replace(/ seconds?/, 's')
    .replace(/ minutes?/, 'm')
    .replace(/ hours?/, 'h')
    .replace(/ days?/, 'd');

  const hasReplies = comment.replies && comment.replies.length > 0;

  return (
    <div className="flex items-start gap-3 w-full">
      <Avatar className="h-8 w-8 border border-border">
        <AvatarImage src={comment.user.avatarUrl} alt={comment.user.name} />
        <AvatarFallback>{comment.user.name.substring(0, 1)}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="bg-muted/60 rounded-lg px-3 py-2">
            <div className="flex items-center gap-1.5">
                <p className="text-xs font-semibold text-primary">{comment.user.name}</p>
                {comment.user.isVerified && <VerifiedBadgeIcon className="h-3 w-3" />}
            </div>
            <p className="text-sm text-foreground break-words">{comment.text}</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground px-3 pt-1">
            <span>{formattedTimestamp}</span>
            <button onClick={handleReply} className="font-semibold hover:text-foreground">{commentTranslations[currentLanguage].reply}</button>
        </div>
        {hasReplies && (
            <div className="pl-3 mt-2">
                 <button className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground">
                    <ChevronsDown className="w-3.5 h-3.5"/>
                    {commentTranslations[currentLanguage].viewReplies.replace('{count}', String(comment.replies!.length))}
                 </button>
            </div>
        )}
      </div>
      <div className="flex flex-col items-center gap-0.5 pt-2">
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground" onClick={handleToggleLike}>
            <Heart className={cn("h-4 w-4", isLiked && "text-red-500 fill-current")} />
          </Button>
          <span className="text-xs text-muted-foreground">{formatCount(likeCount)}</span>
      </div>
    </div>
  );
}
