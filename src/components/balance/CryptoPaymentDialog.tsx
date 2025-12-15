
"use client";

import React, { useState, useCallback, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";
import { Copy, Check, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';

export type CryptoCurrency = 'USDT (TRC20)' | 'Bitcoin' | 'Ethereum';

interface CryptoPaymentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  amountUSD: number;
  currency: CryptoCurrency;
  onConfirm: (currency: CryptoCurrency) => void;
}

const cryptoDetails = {
    'USDT (TRC20)': {
        address: "TSoR9QuEUDbiRLep44aLNRewy7SBugcKR1",
        network: "TRON (TRC20)",
        warnings: {
            ar: ["أرسل فقط USDT إلى هذا العنوان.", "تأكد من أنك تستخدم شبكة TRON (TRC20).", "إرسال أي عملة أخرى أو استخدام شبكة خاطئة قد يؤدي إلى خسارة أموالك بشكل دائم."],
            en: ["Only send USDT to this address.", "Ensure you are using the TRON (TRC20) network.", "Sending any other currency or using the wrong network may result in a permanent loss of funds."]
        }
    },
    'Bitcoin': {
        address: "1Jb6TbhY2popSP9sG3QtogUK4RtrHX8AFX",
        network: "Bitcoin (BTC)",
        warnings: {
            ar: ["أرسل فقط Bitcoin (BTC) إلى هذا العنوان.", "تأكد من أنك تستخدم شبكة Bitcoin.", "إرسال أي عملة أخرى قد يؤدي إلى خسارة أموالك بشكل دائم."],
            en: ["Only send Bitcoin (BTC) to this address.", "Ensure you are using the Bitcoin network.", "Sending any other currency may result in a permanent loss of funds."]
        }
    },
    'Ethereum': {
        address: "0x95cf1043255ab0fe572cdb7d88bde506f1465a8d",
        network: "Ethereum (ERC20)",
        warnings: {
            ar: ["أرسل فقط Ethereum (ETH) إلى هذا العنوان.", "تأكد من أنك تستخدم شبكة Ethereum (ERC20).", "إرسال أي عملة أخرى أو استخدام شبكة خاطئة قد يؤدي إلى خسارة أموالك بشكل دائم."],
            en: ["Only send Ethereum (ETH) to this address.", "Ensure you are using the Ethereum (ERC20) network.", "Sending any other currency or using the wrong network may result in a permanent loss of funds."]
        }
    }
};

const translations = {
    ar: {
        title: "الدفع بعملة {currency}",
        walletAddress: "عنوان المحفظة (شبكة {network})",
        scanQr: "أو امسح الرمز ضوئيًا",
        warningTitle: "مهم: أرسل المبلغ الصحيح والشبكة الصحيحة",
        copied: "تم نسخ العنوان!",
        copy: "نسخ",
        confirmPayment: "لقد قمت بالتحويل",
        paymentConfirmedTitle: "في انتظار التأكيد",
        paymentConfirmedDesc: "سيتم إضافة الرصيد إلى حسابك بمجرد تأكيد التحويل على الشبكة. (هذا عرض تجريبي)",
        cancel: "إلغاء",
    },
    en: {
        title: "Pay with {currency}",
        walletAddress: "Wallet Address ({network} Network)",
        scanQr: "Or scan the QR code",
        warningTitle: "Important: Send Correct Amount & Network",
        copied: "Address Copied!",
        copy: "Copy",
        confirmPayment: "I Have Transferred",
        paymentConfirmedTitle: "Awaiting Confirmation",
        paymentConfirmedDesc: "Your balance will be credited once the transaction is confirmed on the network. (This is a demo).",
        cancel: "Cancel",
    }
};

const currentLanguage = 'ar';
const t = translations[currentLanguage];

export function CryptoPaymentDialog({ isOpen, onOpenChange, amountUSD, currency, onConfirm }: CryptoPaymentDialogProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);
  
  const details = useMemo(() => cryptoDetails[currency], [currency]);

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${details.address}&ecc=H&margin=10`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(details.address);
    setHasCopied(true);
    toast({ title: t.copied, duration: 2000 });
    setTimeout(() => setHasCopied(false), 2500);
  }, [toast, details.address]);

  const handleConfirm = () => {
    onConfirm(currency);
    onOpenChange(false);
    toast({
        title: t.paymentConfirmedTitle,
        description: t.paymentConfirmedDesc,
        duration: 5000,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card text-card-foreground border-border shadow-xl" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <DialogTitle className="text-primary">{t.title.replace('{currency}', currency)}</DialogTitle>
          <DialogDescription>
            {`Please send exactly ${amountUSD.toFixed(2)} USD worth of ${currency.split(' ')[0]} to the address below.`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          <div>
            <label htmlFor="wallet-address" className="text-xs font-semibold text-muted-foreground">{t.walletAddress.replace('{network}', details.network)}</label>
            <div className="flex items-center gap-2 mt-1">
                <Input id="wallet-address" readOnly value={details.address} className="bg-background text-sm truncate" />
                <Button variant="outline" size="icon" onClick={handleCopy}>
                    {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-2">{t.scanQr}</p>
            <div className="bg-white p-2 rounded-lg inline-block border">
              <img src={qrCodeUrl} alt={`${currency} Wallet QR Code`} width={180} height={180} />
            </div>
          </div>
          
          <div className="p-3 border-l-4 border-destructive bg-destructive/10 rounded-r-lg text-destructive-foreground">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5"/>
              <div>
                <h4 className="font-semibold">{t.warningTitle}</h4>
                <ul className="text-xs list-disc pl-4 mt-1 space-y-1">
                  {details.warnings[currentLanguage].map((warning, i) => <li key={i}>{warning}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>{t.cancel}</Button>
            <Button onClick={handleConfirm}>{t.confirmPayment}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    