"use client";

import React, { useState, useCallback } from 'react';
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

interface CryptoPaymentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  amountUSD: number;
  onConfirm: () => void;
}

const translations = {
    ar: {
        title: "الدفع بعملة USDT (TRC20)",
        walletAddress: "عنوان المحفظة (شبكة TRON TRC20)",
        scanQr: "أو امسح الرمز ضوئيًا",
        warningTitle: "مهم: أرسل المبلغ الصحيح والشبكة الصحيحة",
        warning1: "أرسل فقط USDT إلى هذا العنوان.",
        warning2: "تأكد من أنك تستخدم شبكة TRON (TRC20).",
        warning3: "إرسال أي عملة أخرى أو استخدام شبكة خاطئة قد يؤدي إلى خسارة أموالك بشكل دائم.",
        copied: "تم نسخ العنوان!",
        copy: "نسخ",
        confirmPayment: "لقد قمت بالتحويل",
        paymentConfirmedTitle: "في انتظار التأكيد",
        paymentConfirmedDesc: "سيتم إضافة الرصيد إلى حسابك بمجرد تأكيد التحويل على الشبكة. (هذا عرض تجريبي)",
        cancel: "إلغاء",
    },
    en: {
        title: "Pay with USDT (TRC20)",
        walletAddress: "Wallet Address (TRON TRC20 Network)",
        scanQr: "Or scan the QR code",
        warningTitle: "Important: Send Correct Amount & Network",
        warning1: "Only send USDT to this address.",
        warning2: "Ensure you are using the TRON (TRC20) network.",
        warning3: "Sending any other currency or using the wrong network may result in a permanent loss of funds.",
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

const USDT_WALLET_ADDRESS = "THHZyDwR3MWwRLJ6ULN9xtnP1jXaMJYwj5";

export function CryptoPaymentDialog({ isOpen, onOpenChange, amountUSD, onConfirm }: CryptoPaymentDialogProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);
  
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${USDT_WALLET_ADDRESS}&ecc=H&margin=10`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(USDT_WALLET_ADDRESS);
    setHasCopied(true);
    toast({ title: t.copied, duration: 2000 });
    setTimeout(() => setHasCopied(false), 2500);
  }, [toast]);

  const handleConfirm = () => {
    onConfirm();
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
          <DialogTitle className="text-primary">{t.title}</DialogTitle>
          <DialogDescription>
            {`Please send exactly ${amountUSD.toFixed(2)} USDT to the address below.`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          <div>
            <label htmlFor="wallet-address" className="text-xs font-semibold text-muted-foreground">{t.walletAddress}</label>
            <div className="flex items-center gap-2 mt-1">
                <Input id="wallet-address" readOnly value={USDT_WALLET_ADDRESS} className="bg-background text-sm truncate" />
                <Button variant="outline" size="icon" onClick={handleCopy}>
                    {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-2">{t.scanQr}</p>
            <div className="bg-white p-2 rounded-lg inline-block border">
              <img src={qrCodeUrl} alt="USDT TRC20 Wallet QR Code" width={180} height={180} />
            </div>
          </div>
          
          <div className="p-3 border-l-4 border-destructive bg-destructive/10 rounded-r-lg text-destructive-foreground">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5"/>
              <div>
                <h4 className="font-semibold">{t.warningTitle}</h4>
                <ul className="text-xs list-disc pl-4 mt-1 space-y-1">
                  <li>{t.warning1}</li>
                  <li>{t.warning2}</li>
                  <li>{t.warning3}</li>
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
