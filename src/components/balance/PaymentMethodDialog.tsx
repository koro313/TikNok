"use client";

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreditCard, Landmark, Bitcoin, Smartphone, UserSquare, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SwigMasterIcon } from '../ui/swig-master-icon';

interface PaymentMethodDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  amountUSD: number;
  onConfirm: (paymentMethod: string) => void;
  translations: {
    title: string;
    description: string;
    bankCards: string;
    bankTransfer: string;
    mobileWallets: string;
    crypto: string;
    exclusiveAgents: string;
    payNow: string;
    comingSoon: string;
  };
}

export function PaymentMethodDialog({ isOpen, onOpenChange, amountUSD, onConfirm, translations }: PaymentMethodDialogProps) {
  
  const paymentOptions = [
    { 
      name: translations.bankCards, 
      icon: CreditCard, 
      details: "Visa, Mastercard", 
      iconColor: "text-blue-500",
      enabled: true
    },
    { 
      name: translations.mobileWallets, 
      icon: Smartphone, 
      details: "Zain Cash, Asia Hawala, Swig Master", 
      customIcon: SwigMasterIcon,
      iconColor: "text-green-500",
      enabled: true
    },
    { 
      name: translations.crypto, 
      icon: Bitcoin, 
      details: "Bitcoin, Ethereum, USDT", 
      iconColor: "text-orange-500",
      enabled: true
    },
    { 
      name: translations.bankTransfer, 
      icon: Landmark, 
      details: translations.comingSoon, 
      iconColor: "text-purple-500",
      enabled: false
    },
    { 
      name: translations.exclusiveAgents, 
      icon: UserSquare, 
      details: translations.comingSoon, 
      iconColor: "text-cyan-500",
      enabled: false
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 m-0 w-full h-full max-w-full max-h-full sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-xl bg-background text-foreground overflow-hidden flex flex-col">
        <DialogHeader className="p-4 sm:p-6 pb-2 text-left flex-shrink-0">
          <DialogTitle className="text-xl font-headline text-primary">{translations.title}</DialogTitle>
          <DialogDescription>
            {translations.description.replace('{amount}', amountUSD.toFixed(2))}
          </DialogDescription>
        </DialogHeader>
        
        <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-3 right-3 h-7 w-7 text-muted-foreground hover:text-foreground"
            onClick={() => onOpenChange(false)}
        >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
        </Button>
        
        <div className="flex-1 min-h-0">
            <ScrollArea className="h-full">
              <div className="space-y-3 p-4 sm:p-6 pt-2">
                {paymentOptions.map((option) => (
                  <button
                    key={option.name}
                    onClick={() => option.enabled && onConfirm(option.name)}
                    disabled={!option.enabled}
                    className="w-full text-left p-4 flex items-center gap-4 rounded-lg border bg-card hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <div className="flex-shrink-0">
                        <option.icon className={`h-6 w-6 ${option.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-card-foreground">{option.name}</p>
                      <div className="text-xs text-muted-foreground flex items-center gap-x-2 flex-wrap">
                          {option.details.split(', ').map((detail, i) => (
                              <span key={i} className="flex items-center gap-1">
                                {detail === 'Swig Master' && <SwigMasterIcon className="h-3 w-3" />}
                                {detail}
                              </span>
                          ))}
                      </div>
                    </div>
                    {option.enabled && (
                        <div className="flex-shrink-0">
                            <span className="text-sm font-semibold text-primary">{translations.payNow} &rarr;</span>
                        </div>
                    )}
                  </button>
                ))}
              </div>
            </ScrollArea>
        </div>
        
        <DialogFooter className="p-4 sm:p-6 border-t bg-background/80 backdrop-blur-sm flex-shrink-0">
          <Button variant="outline" className="w-full" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
