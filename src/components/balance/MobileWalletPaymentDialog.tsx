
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
import { Input } from '../ui/input';
import Image from 'next/image';

export type MobileWallet = 'Zain Cash' | 'Asia Hawala' | 'Swig Master';

interface MobileWalletPaymentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  amountUSD: number;
  wallet: MobileWallet;
  onConfirm: (wallet: MobileWallet) => void;
}

const walletDetails = {
    'Zain Cash': {
        identifier: "009647814913209",
        qrData: "009647814913209",
        instructions: {
            ar: ["افتح تطبيق Zain Cash.", "اختر 'دفع للتاجر' أو 'تحويل أموال'.", "امسح رمز الاستجابة السريعة أو أدخل الرقم يدويًا.", "تأكد من المبلغ وأكمل الدفع."],
            en: ["Open your Zain Cash app.", "Select 'Pay Merchant' or 'Send Money'.", "Scan the QR code or enter the number manually.", "Confirm the amount and complete the payment."]
        }
    },
    'Asia Hawala': {
        identifier: "Service not configured",
        qrData: null,
        instructions: {
            ar: ["هذه الخدمة غير مكوّنة حاليًا."],
            en: ["This service is not currently configured."]
        }
    },
    'Swig Master': {
        identifier: "Service not configured",
        qrData: null,
        instructions: {
            ar: ["هذه الخدمة غير مكوّنة حاليًا."],
            en: ["This service is not currently configured."]
        }
    }
};

const translations = {
    ar: {
        title: "الدفع بواسطة {wallet}",
        paymentId: "معرّف الدفع",
        scanQr: "أو امسح الرمز ضوئيًا",
        instructions: "التعليمات",
        copied: "تم نسخ المعرّف!",
        copy: "نسخ",
        confirmPayment: "لقد قمت بالتحويل",
        paymentConfirmedTitle: "في انتظار التأكيد",
        paymentConfirmedDesc: "سيتم إضافة الرصيد إلى حسابك بمجرد تأكيد التحويل. (هذا عرض تجريبي)",
        cancel: "إلغاء",
    },
    en: {
        title: "Pay with {wallet}",
        paymentId: "Payment ID",
        scanQr: "Or scan the QR code",
        instructions: "Instructions",
        copied: "ID Copied!",
        copy: "Copy",
        confirmPayment: "I Have Transferred",
        paymentConfirmedTitle: "Awaiting Confirmation",
        paymentConfirmedDesc: "Your balance will be credited once the transaction is confirmed. (This is a demo).",
        cancel: "Cancel",
    }
};

const currentLanguage = 'ar';
const t = translations[currentLanguage];

export function MobileWalletPaymentDialog({ isOpen, onOpenChange, amountUSD, wallet, onConfirm }: MobileWalletPaymentDialogProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);
  
  const details = useMemo(() => walletDetails[wallet], [wallet]);
  const qrCodeUrl = details.qrData ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(details.qrData)}&ecc=H&margin=10` : null;

  const isConfigured = details.qrData !== null;

  const handleCopy = useCallback(() => {
    if (!isConfigured) return;
    navigator.clipboard.writeText(details.identifier);
    setHasCopied(true);
    toast({ title: t.copied, duration: 2000 });
    setTimeout(() => setHasCopied(false), 2500);
  }, [toast, details.identifier, isConfigured]);

  const handleConfirm = () => {
    onConfirm(wallet);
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
          <DialogTitle className="text-primary">{t.title.replace('{wallet}', wallet)}</DialogTitle>
          <DialogDescription>
            {isConfigured ? `Please transfer exactly ${amountUSD.toFixed(2)} USD to the following account.` : details.instructions[currentLanguage][0]}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {isConfigured && qrCodeUrl && (
            <>
              <div>
                <label htmlFor="wallet-id" className="text-xs font-semibold text-muted-foreground">{t.paymentId}</label>
                <div className="flex items-center gap-2 mt-1">
                    <Input id="wallet-id" readOnly value={details.identifier} className="bg-background text-sm truncate" />
                    <Button variant="outline" size="icon" onClick={handleCopy}>
                        {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-2">{t.scanQr}</p>
                <div className="bg-white p-2 rounded-lg inline-block border">
                  <Image src={qrCodeUrl} alt={`${wallet} QR Code`} width={180} height={180} />
                </div>
              </div>
            </>
          )}
          
          <div className="p-3 border-l-4 border-primary bg-primary/10 rounded-r-lg text-primary-foreground">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5 text-primary"/>
              <div>
                <h4 className="font-semibold">{t.instructions}</h4>
                <ul className="text-xs list-decimal pl-4 mt-1 space-y-1">
                  {details.instructions[currentLanguage].map((instruction, i) => <li key={i}>{instruction}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>{t.cancel}</Button>
            <Button onClick={handleConfirm} disabled={!isConfigured}>{t.confirmPayment}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
