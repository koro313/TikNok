'use client';

import React, { useEffect, useCallback, useState } from 'react';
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

  useEffect(() => {
    const timer = setTimeout(onComplete, duration);
    return () => clearTimeout(timer);
  }, [onComplete, duration]);

  const sender = mockUsers.user1; // Simulate the current user sending the gift

  return (
    <div className="animate-gift-card-in-out w-full max-w-xs pointer-events-none">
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

    useEffect(() => {
        const videoElement = videoRef.current;
        const timer = setTimeout(onComplete, animationDuration); 
        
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
    }, [onComplete, animation.gift.premiumAnimationUrl]); // Dependency on URL ensures restart
    
    if (!animation.gift.premiumAnimationUrl) {
        return null;
    }

    return (
        <>
            <div className="fixed inset-0 flex items-center justify-center z-[200] pointer-events-none overflow-hidden p-4">
                <div className="animate-premium-gift-reveal text-center">
                    <video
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
    const [slots, setSlots] = useState<(GiftAnimation | null)[]>([null, null, null]);

    useEffect(() => {
        const activeAnimationIds = new Set(slots.filter(Boolean).map(a => a!.id));
        const pendingAnimations = animations.filter(a => !activeAnimationIds.has(a.id));

        if (pendingAnimations.length > 0) {
            const newSlots = [...slots];
            let changed = false;
            for (let i = 0; i < newSlots.length; i++) {
                if (newSlots[i] === null && pendingAnimations.length > 0) {
                    newSlots[i] = pendingAnimations.shift()!;
                    changed = true;
                }
            }
            if (changed) {
                setSlots(newSlots);
            }
        }
    }, [animations, slots]);

    const handleComplete = useCallback((id: string, slotIndex: number) => {
        onAnimationComplete(id);
        setSlots(prevSlots => {
            const newSlots = [...prevSlots];
            if (newSlots[slotIndex]?.id === id) {
                newSlots[slotIndex] = null;
            }
            return newSlots;
        });
    }, [onAnimationComplete]);

    const premiumAnimation = animations.find(a => a.gift.animationType === 'premium' && !slots.some(s => s?.id === a.id));

    if (premiumAnimation) {
        return (
            <PremiumGiftAnimation
                key={premiumAnimation.id}
                animation={premiumAnimation}
                onComplete={() => onAnimationComplete(premiumAnimation.id)}
            />
        );
    }
    
    return (
      <div className="absolute top-20 left-4 z-[100] w-full max-w-xs space-y-2">
        {slots.map((animation, index) =>
          animation ? (
            <AnimationCard
              key={animation.id}
              animation={animation}
              onComplete={() => handleComplete(animation.id, index)}
            />
          ) : null
        )}
      </div>
    );
}
