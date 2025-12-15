"use client";

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreditCard, Landmark, Bitcoin, Smartphone, UserSquare, X, ArrowLeft } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SwigMasterIcon } from '../ui/swig-master-icon';
import { CryptoPaymentDialog, type CryptoCurrency } from './CryptoPaymentDialog';
import { MobileWalletPaymentDialog, type MobileWallet } from './MobileWalletPaymentDialog';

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

type DialogView = 'main' | 'crypto' | 'mobile';

export function PaymentMethodDialog({ isOpen, onOpenChange, amountUSD, onConfirm, translations }: PaymentMethodDialogProps) {
  const [view, setView] = useState<DialogView>('main');
  
  const [isCryptoDialogOpen, setIsCryptoDialogOpen] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoCurrency | null>(null);

  const [isMobileWalletDialogOpen, setIsMobileWalletDialogOpen] = useState(false);
  const [selectedMobileWallet, setSelectedMobileWallet] = useState<MobileWallet | null>(null);


  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setView('main');
    }
    onOpenChange(open);
  };
  
  const handleCryptoSelect = (currency: CryptoCurrency) => {
    setSelectedCrypto(currency);
    setIsCryptoDialogOpen(true);
    onOpenChange(false); // Close main dialog
  };
  
  const handleCryptoDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedCrypto(null);
    }
    setIsCryptoDialogOpen(open);
  };
  
  const handleCryptoConfirm = (currency: CryptoCurrency) => {
    onConfirm(currency);
    setView('main');
  };

  const handleMobileWalletSelect = (wallet: MobileWallet) => {
    setSelectedMobileWallet(wallet);
    setIsMobileWalletDialogOpen(true);
    onOpenChange(false); // Close main dialog
  };

  const handleMobileWalletDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedMobileWallet(null);
    }
    setIsMobileWalletDialogOpen(open);
  };

  const handleMobileWalletConfirm = (wallet: MobileWallet) => {
    onConfirm(wallet);
    setView('main');
  };

  const paymentOptions = [
    { name: translations.bankCards, icon: CreditCard, details: "Visa, Mastercard", iconColor: "text-blue-500", enabled: true, action: () => onConfirm(translations.bankCards) },
    { name: translations.mobileWallets, icon: Smartphone, details: "Zain Cash, Asia Hawala, Swig Master", customIcon: SwigMasterIcon, iconColor: "text-green-500", enabled: true, action: () => setView('mobile') },
    { name: translations.crypto, icon: Bitcoin, details: "Bitcoin, Ethereum, USDT", iconColor: "text-orange-500", enabled: true, action: () => setView('crypto') },
    { name: translations.bankTransfer, icon: Landmark, details: translations.comingSoon, iconColor: "text-purple-500", enabled: false, action: () => {} },
    { name: translations.exclusiveAgents, icon: UserSquare, details: translations.comingSoon, iconColor: "text-cyan-500", enabled: false, action: () => {} },
  ];
  
  const cryptoOptions: { name: CryptoCurrency; icon: React.ElementType }[] = [
    { name: 'USDT (TRC20)', icon: Bitcoin },
    { name: 'Bitcoin', icon: Bitcoin },
    { name: 'Ethereum', icon: Bitcoin },
  ];

  const mobileWalletOptions: { name: MobileWallet, icon: React.ElementType, customIcon?: React.ElementType }[] = [
      { name: 'Zain Cash', icon: Smartphone },
      { name: 'Asia Hawala', icon: Smartphone },
      { name: 'Swig Master', icon: Smartphone, customIcon: SwigMasterIcon },
  ];

  const CurrentTitle = () => {
    switch (view) {
        case 'crypto': return translations.crypto;
        case 'mobile': return translations.mobileWallets;
        default: return translations.title;
    }
  }

  const CurrentDescription = () => {
     switch (view) {
        case 'crypto': return "Select a cryptocurrency";
        case 'mobile': return "Select a mobile wallet";
        default: return translations.description.replace('{amount}', amountUSD.toFixed(2));
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md bg-background text-foreground">
          <DialogHeader>
             {view !== 'main' && (
              <Button variant="ghost" size="icon" className="absolute top-3 left-3 h-7 w-7" onClick={() => setView('main')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <DialogTitle className="text-xl font-headline text-primary text-center">{CurrentTitle()}</DialogTitle>
            <DialogDescription className="text-center">
              <CurrentDescription />
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="h-[400px] w-full rounded-md border p-4">
            {view === 'main' && (
              <div className="space-y-3">
                {paymentOptions.map((option) => (
                  <button key={option.name} onClick={() => option.enabled && option.action()} disabled={!option.enabled} className="w-full text-left p-4 flex items-center gap-4 rounded-lg border bg-card hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                    <div className="flex-shrink-0"><option.icon className={`h-6 w-6 ${option.iconColor}`} /></div>
                    <div className="flex-1">
                      <p className="font-semibold text-card-foreground">{option.name}</p>
                      <div className="text-xs text-muted-foreground flex items-center gap-x-2 flex-wrap">
                        {option.details.split(', ').map((detail, i) => (<span key={i} className="flex items-center gap-1">{detail === 'Swig Master' && <option.customIcon className="h-3 w-3" />}{detail}</span>))}
                      </div>
                    </div>
                    {option.enabled && (<div className="flex-shrink-0"><span className="text-sm font-semibold text-primary">{translations.payNow} &rarr;</span></div>)}
                  </button>
                ))}
              </div>
            )}
            {view === 'crypto' && (
                <div className="space-y-3">
                    {cryptoOptions.map((option) => (
                        <button key={option.name} onClick={() => handleCryptoSelect(option.name)} className="w-full text-left p-4 flex items-center gap-4 rounded-lg border bg-card hover:bg-muted/50 transition-all">
                            <div className="flex-shrink-0"><option.icon className="h-6 w-6 text-orange-500" /></div>
                            <div className="flex-1"><p className="font-semibold text-card-foreground">{option.name}</p></div>
                            <div className="flex-shrink-0"><span className="text-sm font-semibold text-primary">{translations.payNow} &rarr;</span></div>
                        </button>
                    ))}
                </div>
            )}
            {view === 'mobile' && (
                <div className="space-y-3">
                    {mobileWalletOptions.map((option) => (
                        <button key={option.name} onClick={() => handleMobileWalletSelect(option.name)} className="w-full text-left p-4 flex items-center gap-4 rounded-lg border bg-card hover:bg-muted/50 transition-all">
                            <div className="flex-shrink-0">
                                {option.customIcon ? <option.customIcon className="h-6 w-6 text-green-500" /> : <option.icon className="h-6 w-6 text-green-500" />}
                            </div>
                            <div className="flex-1"><p className="font-semibold text-card-foreground">{option.name}</p></div>
                            <div className="flex-shrink-0"><span className="text-sm font-semibold text-primary">{translations.payNow} &rarr;</span></div>
                        </button>
                    ))}
                </div>
            )}
          </ScrollArea>
          
          <DialogFooter>
            <Button variant="outline" className="w-full" onClick={() => handleOpenChange(false)}>Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {selectedCrypto && (
        <CryptoPaymentDialog
          isOpen={isCryptoDialogOpen}
          onOpenChange={handleCryptoDialogClose}
          amountUSD={amountUSD}
          currency={selectedCrypto}
          onConfirm={handleCryptoConfirm}
        />
      )}
       {selectedMobileWallet && (
        <MobileWalletPaymentDialog
          isOpen={isMobileWalletDialogOpen}
          onOpenChange={handleMobileWalletDialogClose}
          amountUSD={amountUSD}
          wallet={selectedMobileWallet}
          onConfirm={handleMobileWalletConfirm}
        />
      )}
    </>
  );
}