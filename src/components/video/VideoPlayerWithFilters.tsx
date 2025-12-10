"use client";

import type { VideoFilter } from '@/lib/types';
import { cn } from '@/lib/utils';
import React, { useRef, useEffect } from 'react';

interface VideoPlayerWithFiltersProps {
  src: MediaStream | null;
  filter: VideoFilter;
  className?: string;
}

const getFilterStyle = (f: VideoFilter): React.CSSProperties => {
    switch (f) {
      case 'none': return { filter: 'none' };
      case 'grayscale': case 'sepia': case 'invert': case 'saturate': case 'contrast':
        return { filter: `${f}(100%)` };
      case 'brightness': return { filter: `${f}(150%)` };
      case 'blur': return { filter: `${f}(3px)` };
      case 'hue-rotate': return { filter: `${f}(90deg)` };
      case 'contrast-saturate': return { filter: 'contrast(110%) saturate(110%)' };
      case 'brightness-saturate': return { filter: 'brightness(110%) saturate(120%)' };
      case 'hue-saturate': return { filter: 'hue-rotate(-5deg) saturate(115%)' };
      default: return { filter: 'none' };
    }
};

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
        {/* This part is now mostly handled by the parent component's loading state */}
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
