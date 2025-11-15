"use client";

import React, { useState } from 'react';
import { mockLiveGifts } from '@/data/mockLiveGifts';
import { LiveGiftItem } from '@/components/balance/LiveGiftItem';
import { HCoinIcon } from '@/components/ui/h-coin-icon';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { LiveGift } from '@/lib/types';
import { SendGiftDialog } from './SendGiftDialog';
import { ScrollArea } from '../ui/scroll-area';
import { PlusCircle, X } from 'lucide-react';
import { ClientFormattedNumber } from '../ui/ClientFormattedNumber';

interface VideoGiftPopoverProps {
  userBalanceHCoins: number;
  currentLanguage: 'ar' | 'en';
  translations: Record<string, any>;
  onClose: () => void;
  onSendGift: (gift: LiveGift, quantity: number) => void;
}

export function VideoGiftPopover({ userBalanceHCoins, currentLanguage, translations, onClose, onSendGift }: VideoGiftPopoverProps) {
  const [selectedGift, setSelectedGift] = useState<LiveGift | null>(null);
  const sortedGifts = [...mockLiveGifts].sort((a, b) => a.priceHCoins - b.priceHCoins);

  const handleSendFromDialog = (gift: LiveGift, quantity: number) => {
    onSendGift(gift, quantity);
  };

  return (
    <>
      <div className="flex flex-col h-full w-full">
        <header className="flex-shrink-0 px-4 pt-4 pb-2">
            <div className="flex items-center justify-between relative text-center border-b border-border/50 pb-3 mb-2">
                 <h3 className="text-sm font-semibold text-foreground w-full">{translations.gifts}</h3>
                 <Button variant="ghost" size="icon" className="absolute right-0 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground" onClick={onClose}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
          <div className="flex items-center justify-between text-sm p-2 bg-background/50 rounded-lg">
              <div className="flex items-center gap-1.5">
                <HCoinIcon className="h-5 w-5" />
                <span className="font-bold text-accent"><ClientFormattedNumber value={userBalanceHCoins} /></span>
              </div>
              <Button asChild variant="outline" size="sm" className="h-7 px-2.5 text-xs text-primary border-primary hover:bg-primary/10">
                <Link href="/balance" onClick={onClose}>
                  <PlusCircle className="mr-1.5 h-3.5 w-3.5" />
                  {translations.rechargeBalanceLink || 'Recharge'}
                </Link>
              </Button>
            </div>
        </header>
        
        <main className="flex-1 min-h-0 py-2">
          <ScrollArea className="h-full px-4">
           <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {sortedGifts.map((gift) => (
              <LiveGiftItem
                key={gift.id}
                gift={gift}
                currentLanguage={currentLanguage}
                onSelect={setSelectedGift}
                translations={{
                  giftName: translations[gift.nameKey as keyof typeof translations],
                  sendGiftButton: translations.sendGiftButton,
                  hKoinCurrencyShort: translations.hKoinCurrencyShort,
                }}
              />
            ))}
          </div>
          </ScrollArea>
        </main>
      </div>
      <SendGiftDialog
        isOpen={!!selectedGift}
        onOpenChange={(isOpen) => { if (!isOpen) setSelectedGift(null); }}
        gift={selectedGift}
        userBalanceHCoins={userBalanceHCoins}
        onSend={handleSendFromDialog}
      />
    </>
  );
}
