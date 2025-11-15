
"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HCoinIcon } from '@/components/ui/h-coin-icon';
import type { LiveGift } from '@/lib/types';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ClientFormattedNumber } from '../ui/ClientFormattedNumber';

interface LiveGiftItemProps {
  gift: LiveGift;
  currentLanguage: 'ar' | 'en';
  onSend?: (gift: LiveGift) => void;
  onSelect?: (gift: LiveGift) => void;
  translations: {
    giftName: string;
    sendGiftButton: string;
    hKoinCurrencyShort: string;
  };
}

export function LiveGiftItem({ gift, currentLanguage, onSend, onSelect, translations }: LiveGiftItemProps) {
  const IconComponent = gift.icon;

  const handleClick = () => {
    if (onSelect) {
      onSelect(gift);
    } else if (onSend) {
      onSend(gift);
    }
  };

  return (
    <Card className="flex flex-col items-center justify-between p-3 shadow-md hover:shadow-lg transition-shadow bg-card/50 border-border">
      <CardHeader className="p-2 text-center min-h-[100px] flex flex-col items-center justify-center">
        {IconComponent ? (
          <IconComponent className="h-12 w-12 text-primary mb-2" />
        ) : gift.emoji ? (
          <span className="text-5xl mb-2" role="img" aria-label={translations.giftName} style={{ textShadow: 'none' }}>{gift.emoji}</span>
        ) : gift.imagePlaceholder ? (
          <Image
            src={gift.imagePlaceholder}
            alt={translations.giftName}
            width={64}
            height={64}
            className="mb-2 rounded object-contain"
            data-ai-hint={gift.dataAiHint}
          />
        ) : (
          <div className="h-12 w-12 bg-muted rounded flex items-center justify-center text-muted-foreground text-2xl font-bold mb-2">?</div>
        )}
        <CardTitle className="text-sm font-semibold text-primary">{translations.giftName}</CardTitle>
      </CardHeader>
      <CardContent className="p-1 text-center">
        <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
          <HCoinIcon className="h-3 w-3" />
          <ClientFormattedNumber value={gift.priceHCoins} /> {translations.hKoinCurrencyShort}
        </div>
      </CardContent>
      <CardFooter className="p-2 mt-2 w-full">
        <Button
          size="sm"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs"
          onClick={handleClick}
        >
          <Send className={cn("h-3 w-3", currentLanguage === 'ar' ? 'ml-1.5' : 'mr-1.5')} />
          {translations.sendGiftButton}
        </Button>
      </CardFooter>
    </Card>
  );
}
