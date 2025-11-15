'use client';

import React, { useState, useCallback } from 'react';
import { mockVideos } from '@/data/mockVideos';
import { VideoFeed } from './VideoFeed';
import { GiftAnimationOverlay } from '@/components/live/GiftAnimationOverlay';
import type { LiveGift, GiftAnimation } from '@/lib/types';

export function VideoCardWrapper() {
  const [giftAnimations, setGiftAnimations] = useState<GiftAnimation[]>([]);
  const [userHCoins, setUserHCoins] = useState(2500000); // Mock user balance

  const handleSendGift = useCallback((gift: LiveGift, quantity: number) => {
    const totalCost = gift.priceHCoins * quantity;
    // This check should ideally be in the parent component before calling onSendGift
    if (userHCoins < totalCost) {
      // In a real app, you might show a toast here.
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
        videos={mockVideos}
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
