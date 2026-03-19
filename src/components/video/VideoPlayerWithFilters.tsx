"use client";

import type { VideoFilter } from '@/lib/types';
import { cn } from '@/lib/utils';
import React, { useRef, useEffect } from 'react';
import { getFilterStyle } from '@/lib/videoFilters';

interface VideoPlayerWithFiltersProps {
  src: MediaStream | null;
  filter: VideoFilter;
  className?: string;
}

export function VideoPlayerWithFilters({ src, filter, className }: VideoPlayerWithFiltersProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
        if (src) {
           videoElement.srcObject = src;
           videoElement.play().catch(e => {
                if (e.name !== 'AbortError') {
                    console.error("Video failed to play:", e);
                }
           });
        } else {
            videoElement.srcObject = null;
        }
    }
  }, [src]);

  const filterStyle = getFilterStyle(filter);

  if (!src) {
    return (
      <div className={cn("aspect-video w-full bg-muted flex items-center justify-center rounded-lg", className)}>
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm font-medium">Camera preview loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)}>
      <video
        ref={videoRef}
        key={src.id} 
        className="absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-in-out"
        style={filterStyle}
        loop
        autoPlay
        muted 
        playsInline 
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
