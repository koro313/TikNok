"use client";

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreditCard, Landmark, Bitcoin, Smartphone, UserSquare, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SwigMasterIcon } from '../ui/swig-master-icon';
import { CryptoPaymentDialog } from './CryptoPaymentDialog'; // Import the new component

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
  const [isCryptoDialogOpen, setIsCryptoDialogOpen] = useState(false);

  const handleCryptoClick = () => {
    onOpenChange(false); // Close the main payment dialog
    setIsCryptoDialogOpen(true); // Open the crypto payment dialog
  };

  const paymentOptions = [
    { 
      name: translations.bankCards, 
      icon: CreditCard, 
      details: "Visa, Mastercard", 
      iconColor: "text-blue-500",
      enabled: true,
      action: () => onConfirm(translations.bankCards)
    },
    { 
      name: translations.mobileWallets, 
      icon: Smartphone, 
      details: "Zain Cash, Asia Hawala, Swig Master", 
      customIcon: SwigMasterIcon,
      iconColor: "text-green-500",
      enabled: true,
      action: () => onConfirm(translations.mobileWallets)
    },
    { 
      name: translations.crypto, 
      icon: Bitcoin, 
      details: "Bitcoin, Ethereum, USDT", 
      iconColor: "text-orange-500",
      enabled: true,
      action: handleCryptoClick
    },
    { 
      name: translations.bankTransfer, 
      icon: Landmark, 
      details: translations.comingSoon, 
      iconColor: "text-purple-500",
      enabled: false,
      action: () => {}
    },
    { 
      name: translations.exclusiveAgents, 
      icon: UserSquare, 
      details: translations.comingSoon, 
      iconColor: "text-cyan-500",
      enabled: false,
      action: () => {}
    },
  ];

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md bg-background text-foreground">
          <DialogHeader>
            <DialogTitle className="text-xl font-headline text-primary">{translations.title}</DialogTitle>
            <DialogDescription>
              {translations.description.replace('{amount}', amountUSD.toFixed(2))}
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="h-[400px] w-full rounded-md border p-4">
                <div className="space-y-3">
                  {paymentOptions.map((option) => (
                    <button
                      key={option.name}
                      onClick={() => option.enabled && option.action()}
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
          
          <DialogFooter>
            <Button variant="outline" className="w-full" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <CryptoPaymentDialog
        isOpen={isCryptoDialogOpen}
        onOpenChange={setIsCryptoDialogOpen}
        amountUSD={amountUSD}
        onConfirm={() => onConfirm('USDT (TRC20)')}
      />
    </>
  );
}
