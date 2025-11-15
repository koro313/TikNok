
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import type { Video } from '@/lib/types';
import { Pin, Eye, PlayCircle, Heart } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { formatCount } from '@/lib/utils';

interface ProfileVideoItemProps {
  video: Video;
  isInitiallyWatched?: boolean;
}

export function ProfileVideoItem({ video, isInitiallyWatched = false }: ProfileVideoItemProps) {
  const { toast } = useToast();
  const [isPinned, setIsPinned] = useState(false); // Mock state
  const [isWatched, setIsWatched] = useState(isInitiallyWatched);
  const [clientViews, setClientViews] = useState(0);

  useEffect(() => {
    // Simulate views generation on client-side
    setClientViews(Math.floor(video.likes * (Math.random() * 5 + 1.5) + Math.random() * 1000));
  }, [video.likes]);

  // Update internal state if the prop changes
  useEffect(() => {
    setIsWatched(isInitiallyWatched);
  }, [isInitiallyWatched]);

  const handlePin = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent click from bubbling to parent link/div
    e.preventDefault();
    setIsPinned(prev => !prev);
    toast({
      title: isPinned ? "Video Unpinned (Placeholder)" : "Video Pinned (Placeholder)",
      description: `Video "${video.caption.substring(0,20)}..." is now ${isPinned ? 'unpinned' : 'pinned'}.`,
    });
  }, [toast, isPinned, video.caption]);

  const handleToggleWatched = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsWatched(prev => !prev);
    toast({
      title: `Marked as ${isWatched ? "Unwatched" : "Watched"} (Placeholder)`,
      description: `Video "${video.caption.substring(0,20)}..." status updated.`,
    });
  }, [toast, isWatched, video.caption]);
  

  return (
    <div className="group aspect-9/16 relative rounded-lg overflow-hidden shadow-lg cursor-pointer bg-card border border-border hover:border-primary transition-all duration-200">
      <Image
        src={video.thumbnailUrl || "https://placehold.co/360x640.png"}
        alt={video.caption || 'Video thumbnail'}
        width={360}
        height={640}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        data-ai-hint="video thumbnail social"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="absolute top-1.5 right-1.5 z-10 flex gap-1.5">
        <button
            onClick={handlePin}
            className={cn(
                "p-1.5 rounded-full transition-colors",
                isPinned ? "bg-primary text-primary-foreground hover:bg-primary/80" : "bg-black/40 text-white hover:bg-black/60 backdrop-blur-sm"
            )}
            aria-label={isPinned ? "Unpin video" : "Pin video"}
            title={isPinned ? "Unpin video" : "Pin video"}
        >
            <Pin className="w-3 h-3" />
        </button>
        <button
            onClick={handleToggleWatched}
            className={cn(
                "p-1.5 rounded-full transition-colors",
                isWatched ? "bg-green-500 text-white hover:bg-green-600" : "bg-black/40 text-white hover:bg-black/60 backdrop-blur-sm"
            )}
            aria-label={isWatched ? "Mark as unwatched" : "Mark as watched"}
            title={isWatched ? "Mark as unwatched" : "Mark as watched"}
        >
            <Eye className="w-3 h-3" />
        </button>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-2 text-white z-10">
        <p className="text-xs font-medium truncate">{video.caption || "Untitled Video"}</p>
        <div className="flex items-center gap-2 text-xs opacity-80 mt-0.5">
          <div className="flex items-center gap-0.5">
            <PlayCircle className="w-2.5 h-2.5" />
            <span>{clientViews > 0 ? formatCount(clientViews) : '...'}</span>
          </div>
          <div className="flex items-center gap-0.5">
            <Heart className="w-2.5 h-2.5" />
            <span>{formatCount(video.likes)}</span>
          </div>
        </div>
      </div>
      
      {/* Play icon overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <PlayCircle className="w-12 h-12 text-white/80 drop-shadow-lg" />
      </div>
    </div>
  );
}
