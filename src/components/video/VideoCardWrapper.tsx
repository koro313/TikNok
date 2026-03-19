
'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { mockVideos } from '@/data/mockVideos';
import { VideoFeed } from './VideoFeed';
import { GiftAnimationOverlay } from '@/components/live/GiftAnimationOverlay';
import type { LiveGift, GiftAnimation, Video } from '@/lib/types';

interface VideoCardWrapperProps {
  activeTab?: string;
}

export function VideoCardWrapper({ activeTab = 'forYou' }: VideoCardWrapperProps) {
  const [giftAnimations, setGiftAnimations] = useState<GiftAnimation[]>([]);
  const [userHCoins, setUserHCoins] = useState(2500000); // Mock user balance

  // Algorithm Simulation: Calculate engagement score and sort
  const processedVideos = useMemo(() => {
    const videosWithScores = mockVideos.map(video => {
      // Engagement Algorithm: weighted calculation
      // Shares: 5x, Comments: 3x, Likes: 2x
      const score = (video.likes * 2) + (video.comments * 3) + ((video.shares || 0) * 5);
      return { 
        ...video, 
        engagementScore: score,
        isTrending: score > 50000 // Threshold for trending tag
      };
    });

    if (activeTab === 'trending') {
      // Sort by highest engagement score first
      return [...videosWithScores].sort((a, b) => (b.engagementScore || 0) - (a.engagementScore || 0));
    }

    if (activeTab === 'following') {
      // In a real app, filter by followed users. Here we simulate by showing specific users.
      return videosWithScores.filter(v => ['2', '3', '5'].includes(v.id));
    }

    // Default 'forYou' logic: random-ish or standard mock order
    return videosWithScores;
  }, [activeTab]);

  const handleSendGift = useCallback((gift: LiveGift, quantity: number) => {
    const totalCost = gift.priceHCoins * quantity;
    if (userHCoins < totalCost) {
      console.error("Insufficient balance");
      return;
    }
    setUserHCoins(prev => prev - totalCost);

    const newAnimation: GiftAnimation = {
      id: `${gift.id}-${Date.now()}-${Math.random()}`,
      gift,
      quantity,
    };
    setGiftAnimations(prev => [...prev, newAnimation]);
  }, [userHCoins]);

  const handleAnimationComplete = useCallback((id: string) => {
    setGiftAnimations(prev => prev.filter(a => a.id !== id));
  }, []);

  return (
    <div className="relative h-full w-full bg-black">
      <VideoFeed
        videos={processedVideos}
        onSendGift={handleSendGift}
        userHCoins={userHCoins}
      />
      <GiftAnimationOverlay
        animations={giftAnimations}
        onAnimationComplete={handleAnimationComplete}
      />
    </div>
  );
}
