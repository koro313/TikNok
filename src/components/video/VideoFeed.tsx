'use client';

import React from 'react';
import type { Video, LiveGift } from '@/lib/types';
import { VideoCard } from '../video-card';

interface VideoFeedProps {
  videos: Video[];
  onSendGift: (gift: LiveGift, quantity: number) => void;
  userHCoins: number;
}

export function VideoFeed({ videos, onSendGift, userHCoins }: VideoFeedProps) {
  return (
    <div className="h-full snap-y snap-mandatory overflow-y-scroll scrollbar-hide">
      {videos.map(video => (
        <VideoCard
          key={video.id}
          video={video}
          onSendGift={onSendGift}
          userHCoins={userHCoins}
        />
      ))}
    </div>
  );
}
