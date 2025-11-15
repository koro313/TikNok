'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface VideoActionsProps {
  likes: string;
  comments: string;
  shares: string;
}

export function VideoActions({ likes, comments, shares }: VideoActionsProps) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="flex flex-col items-center gap-5 text-white">
      <div className="flex flex-col items-center">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-12 w-12 bg-black/30 hover:bg-white/20 backdrop-blur-sm"
          onClick={handleLike}
          aria-label="Like video"
        >
          <Heart className={cn('w-8 h-8 transition-all', isLiked ? 'fill-accent text-accent' : 'text-white')} />
        </Button>
        <span className="text-xs font-semibold mt-1">{likes}</span>
      </div>
      <div className="flex flex-col items-center">
        <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 bg-black/30 hover:bg-white/20 backdrop-blur-sm" aria-label="Comment on video">
          <MessageCircle className="w-8 h-8 text-white" />
        </Button>
        <span className="text-xs font-semibold mt-1">{comments}</span>
      </div>
      <div className="flex flex-col items-center">
        <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 bg-black/30 hover:bg-white/20 backdrop-blur-sm" aria-label="Share video">
          <Send className="w-8 h-8 text-white" />
        </Button>
        <span className="text-xs font-semibold mt-1">{shares}</span>
      </div>
    </div>
  );
}
