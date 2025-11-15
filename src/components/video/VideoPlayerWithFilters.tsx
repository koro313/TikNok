"use client";

import type { VideoFilter } from '@/lib/types';
import { cn } from '@/lib/utils';
import React, { useRef, useEffect } from 'react';

interface VideoPlayerWithFiltersProps {
  src: string | null;
  filter: VideoFilter;
  className?: string;
}

export function VideoPlayerWithFilters({ src, filter, className }: VideoPlayerWithFiltersProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && src) {
      videoRef.current.load(); // Ensure video reloads if src changes, especially for data URIs
    }
  }, [src]);

  // Construct filter style string based on the filter type
  // Some filters might need different value formats (e.g., blur(5px), hue-rotate(90deg))
  // For simplicity, most are treated as percentages or unitless here.
  const getFilterValue = (f: VideoFilter): string => {
    switch (f) {
      case 'none':
        return 'none';
      case 'grayscale':
      case 'sepia':
      case 'invert':
      case 'saturate':
      case 'contrast':
        return `${f}(100%)`; // Typically 0-100% or more for contrast/saturate
      case 'brightness':
        return `${f}(150%)`; // Example: 150% brightness
      case 'blur':
        return `${f}(3px)`; // Example: 3px blur
      case 'hue-rotate':
        return `${f}(90deg)`; // Example: 90 degrees hue rotation
      default:
        return 'none';
    }
  };
  
  const filterStyle: React.CSSProperties = {
    filter: getFilterValue(filter),
  };

  if (!src) {
    return (
      <div className={cn("aspect-video w-full bg-muted flex items-center justify-center rounded-lg", className)}>
        <p className="text-muted-foreground">No video selected</p>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full aspect-video overflow-hidden rounded-lg shadow-lg", className)}>
      <video
        ref={videoRef}
        key={src} 
        className="absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-in-out"
        style={filterStyle}
        controls
        loop
        autoPlay
        muted 
        playsInline 
      >
        <source src={src} type="video/mp4" /> {/* Adjust type if needed */}
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
