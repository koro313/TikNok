'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { HCoinIcon } from '@/components/ui/h-coin-icon';
import type { LiveGift } from '@/lib/types';
import Image from 'next/image';
import { Gem, Minus, Plus, Send } from 'lucide-react';
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { ClientFormattedNumber } from '../ui/ClientFormattedNumber';

interface SendGiftDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  gift: LiveGift | null;
  userBalanceHCoins: number;
  onSend: (gift: LiveGift, quantity: number) => void;
}

const translations = {
    ar: {
        title: "إرسال هدية",
        description: "اختر الكمية وأرسل هديتك لإظهار تقديرك.",
        quantity: "الكمية",
        totalCost: "التكلفة الإجمالية:",
        send: "إرسال",
        cancel: "إلغاء",
        insufficientBalance: "رصيد غير كافٍ",
        insufficientBalanceDesc: "ليس لديك ما يكفي من العملات لإرسال هذا العدد من الهدايا.",
    },
    en: {
        title: "Send Gift",
        description: "Select the quantity and send your gift to show appreciation.",
        quantity: "Quantity",
        totalCost: "Total Cost:",
        send: "Send",
        cancel: "Cancel",
        insufficientBalance: "Insufficient Balance",
        insufficientBalanceDesc: "You don't have enough Koins to send this many gifts.",
    }
}
const currentLanguage = 'ar';
const t = translations[currentLanguage];

export function SendGiftDialog({ isOpen, onOpenChange, gift, userBalanceHCoins, onSend }: SendGiftDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
    }
  }, [isOpen]);

  const handleSend = useCallback(() => {
    if (!gift) return;

    const totalCost = gift.priceHCoins * quantity;
    if (userBalanceHCoins < totalCost) {
        toast({
            variant: "destructive",
            title: t.insufficientBalance,
            description: t.insufficientBalanceDesc,
        });
        return;
    }
    
    onSend(gift, quantity);
    onOpenChange(false);
  }, [gift, quantity, userBalanceHCoins, onSend, onOpenChange, toast]);

  if (!gift) {
    return null;
  }

  const giftName = gift.nameKey.startsWith('gift') 
    ? gift.nameKey.replace('gift', '').replace(/([A-Z])/g, ' $1').trim()
    : gift.nameKey;

  const totalCost = gift.priceHCoins * quantity;
  const canAfford = userBalanceHCoins >= totalCost;
  const IconComponent = gift.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs bg-card text-card-foreground border-border shadow-xl" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader className="items-center text-center">
            <div className="w-24 h-24 mb-3 flex items-center justify-center">
                {IconComponent ? (
                    <IconComponent className="h-20 w-20 text-accent" />
                ) : gift.emoji ? (
                    <span className="text-7xl" style={{textShadow: 'none'}}>{gift.emoji}</span>
                ) : gift.imagePlaceholder ? (
                    <Image
                        src={gift.imagePlaceholder}
                        alt={giftName}
                        width={96}
                        height={96}
                        className="object-contain"
                        data-ai-hint={gift.dataAiHint}
                    />
                ) : (
                    <Gem className="h-20 w-20 text-accent" />
                )}
            </div>
            <DialogTitle className="text-primary">{giftName}</DialogTitle>
             <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                <HCoinIcon className="h-4 w-4" />
                <span><ClientFormattedNumber value={gift.priceHCoins} /></span>
            </div>
            <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="quantity" className="text-right">{t.quantity}</label>
                <div className="col-span-2 flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                        <Minus className="h-4 w-4"/>
                    </Button>
                    <Input
                        id="quantity"
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => q + 1)}>
                        <Plus className="h-4 w-4"/>
                    </Button>
                </div>
            </div>
             <div className="flex justify-between items-center text-sm px-2">
                <span className="text-muted-foreground">{t.totalCost}</span>
                <div className={cn("flex items-center gap-1 font-bold", canAfford ? 'text-accent' : 'text-destructive')}>
                    <HCoinIcon className="h-4 w-4" />
                    <span><ClientFormattedNumber value={totalCost} /></span>
                </div>
            </div>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>{t.cancel}</Button>
            <Button onClick={handleSend} disabled={!canAfford}>
                <Send className="mr-2 h-4 w-4"/> {t.send}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
