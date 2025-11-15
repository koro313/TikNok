'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import type { GiftAnimation } from '@/lib/types';
import { HCoinIcon } from '@/components/ui/h-coin-icon';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { mockUsers } from '@/data/mockUsers';

const getAnimationDuration = (totalPrice: number): number => {
  if (totalPrice < 100) return 3000; // 3s for small gifts
  if (totalPrice < 1000) return 4000; // 4s for medium gifts
  if (totalPrice < 10000) return 5000; // 5s for large gifts
  return 7000; // 7s for premium gifts
};

const AnimationCard = ({ animation, onComplete }: { animation: GiftAnimation; onComplete: () => void }) => {
  const { gift, quantity } = animation;
  const duration = getAnimationDuration(gift.priceHCoins * quantity);

  const onCompleteCallback = useCallback(() => {
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const timer = setTimeout(onCompleteCallback, duration);
    return () => clearTimeout(timer);
  }, [onCompleteCallback, duration]);

  const sender = mockUsers.user1; // Simulate the current user sending the gift

  return (
    <div className="animate-gift-card-in-out absolute top-20 left-4 z-[100] w-full max-w-xs pointer-events-none">
      <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-2 rounded-lg shadow-lg border border-accent/30">
        <Avatar className="h-10 w-10 border-2 border-primary">
          <AvatarImage src={sender.avatarUrl} alt={sender.name} />
          <AvatarFallback>{sender.name.substring(0, 1)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">{sender.name}</p>
          <p className="text-xs text-white/80">
            Sent a {gift.nameKey.replace('gift', '').replace(/([A-Z])/g, ' $1').trim()}
            {quantity > 1 && <span className="font-bold text-accent"> x{quantity}</span>}
          </p>
        </div>
        <div className="flex flex-col items-center">
          {gift.icon ? (
            <gift.icon className="h-10 w-10 text-primary" />
          ) : gift.emoji ? (
            <span className="text-4xl" style={{ textShadow: 'none' }}>{gift.emoji}</span>
          ) : gift.imagePlaceholder ? (
            <img src={gift.imagePlaceholder} alt={gift.nameKey} width={40} height={40} className="object-contain" />
          ) : null}
          <p className="text-xs font-bold text-accent flex items-center gap-1">
            <HCoinIcon className="h-3 w-3" />x{gift.priceHCoins}
          </p>
        </div>
      </div>
    </div>
  );
};

// Specific effect for premium gifts with a video URL.
const PremiumGiftAnimation = ({ animation, onComplete }: { animation: GiftAnimation; onComplete: () => void }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const animationDuration = 5000; // The total duration of the effect

    const onCompleteCallback = useCallback(() => {
        onComplete();
    }, [onComplete]);

    useEffect(() => {
        const videoElement = videoRef.current;
        const timer = setTimeout(onCompleteCallback, animationDuration); 
        
        if (videoElement) {
            videoElement.play().catch(e => {
                if (e.name !== 'AbortError') {
                    console.error("Gift animation video failed to play:", e);
                }
            });
        }

        return () => {
            clearTimeout(timer);
            if (videoElement && !videoElement.paused) {
                videoElement.pause();
                videoElement.currentTime = 0;
            }
        };
    }, [onCompleteCallback, animation.gift.premiumAnimationUrl]); // Dependency on URL ensures restart
    
    if (!animation.gift.premiumAnimationUrl) {
        return null;
    }

    return (
        <>
            <div className="fixed inset-0 flex items-center justify-center z-[200] pointer-events-none overflow-hidden p-4">
                <div className="animate-premium-gift-reveal text-center">
                    <video
                        key={animation.gift.premiumAnimationUrl} // Key ensures re-mount on URL change
                        ref={videoRef}
                        muted
                        playsInline
                        className="w-full max-w-lg h-auto drop-shadow-2xl video-fade-edge rounded-lg"
                    >
                      <source src={animation.gift.premiumAnimationUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                </div>
            </div>
            <style jsx>{`
                .video-fade-edge {
                    mask-image: radial-gradient(ellipse at center, black 70%, transparent 100%);
                    -webkit-mask-image: radial-gradient(ellipse at center, black 70%, transparent 100%);
                }
            `}</style>
        </>
    );
};


interface GiftAnimationOverlayProps {
  animations: GiftAnimation[];
  onAnimationComplete: (id: string) => void;
}


export function GiftAnimationOverlay({ animations, onAnimationComplete }: GiftAnimationOverlayProps) {
    const onAnimationCompleteCallback = useCallback((id: string) => {
        onAnimationComplete(id);
    }, [onAnimationComplete]);

  if (animations.length === 0) {
    return null;
  }

  // Display all animations sequentially
  const currentAnimation = animations[0];
  const onComplete = () => onAnimationCompleteCallback(currentAnimation.id);

  // If the gift has a specific video URL, play the premium animation.
  if (currentAnimation.gift.animationType === 'premium' && currentAnimation.gift.premiumAnimationUrl) {
      return <PremiumGiftAnimation key={currentAnimation.id} animation={currentAnimation} onComplete={onComplete} />;
  }

  // Fallback to the default animation card for all other gifts.
  return <AnimationCard key={currentAnimation.id} animation={currentAnimation} onComplete={onComplete} />;
}
