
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
        // Using a direct link to the specific hosted QR code image.
        qrData: "https://placehold.co/250x250/ffffff/000000/png?text=%20&font=sans&data=009647814913209",
        qrImageUrl: "https://placehold.co/250x250/ffffff/000000/png?text=%20&font=sans&data=009647814913209",
        instructions: {
            ar: ["امسح الرمز ضوئيًا باستخدام تطبيق Zain Cash.", "أو أدخل رقم الهاتف يدويًا.", "تأكد من إرسال المبلغ الصحيح لإتمام عملية الشراء."],
            en: ["Scan the QR code with your Zain Cash app.", "Or enter the phone number manually.", "Ensure you send the correct amount to complete the purchase."]
        }
    },
    'Asia Hawala': {
        identifier: "009647700000000",
        qrData: "009647700000000",
        qrImageUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=009647700000000&ecc=H&margin=10",
        instructions: {
            ar: ["امسح الرمز ضوئيًا باستخدام تطبيق Asia Hawala.", "أو أدخل رقم الهاتف يدويًا.", "هذه الميزة هي للعرض التوضيحي فقط."],
            en: ["Scan the QR code with your Asia Hawala app.", "Or enter the phone number manually.", "This feature is for demonstration purposes only."]
        }
    },
    'Swig Master': {
        identifier: "swig-master-demo",
        qrData: "swig-master-demo-payment",
        qrImageUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=swig-master-demo-payment&ecc=H&margin=10",
        instructions: {
            ar: ["امسح الرمز ضوئيًا للدفع عبر Swig Master.", "هذه الميزة هي للعرض التوضيحي فقط."],
            en: ["Scan the QR code to pay via Swig Master.", "This feature is for demonstration purposes only."]
        }
    }
};

const translations = {
    ar: {
        title: "الدفع عبر {wallet}",
        paymentId: "معرف الدفع (رقم الهاتف)",
        scanQr: "أو امسح الرمز ضوئيًا",
        warningTitle: "تعليمات هامة",
        copied: "تم نسخ المعرف!",
        copy: "نسخ",
        confirmPayment: "لقد قمت بالتحويل",
        paymentConfirmedTitle: "تم تأكيد الدفع (تجريبي)",
        paymentConfirmedDesc: "شكرًا لك! سيتم إضافة الرصيد إلى حسابك قريبًا.",
        cancel: "إلغاء",
    },
    en: {
        title: "Pay with {wallet}",
        paymentId: "Payment ID (Phone Number)",
        scanQr: "Or scan the QR code",
        warningTitle: "Important Instructions",
        copied: "ID Copied!",
        copy: "Copy",
        confirmPayment: "I Have Transferred",
        paymentConfirmedTitle: "Payment Confirmed (Demo)",
        paymentConfirmedDesc: "Thank you! Your balance will be credited shortly.",
        cancel: "Cancel",
    }
};

const currentLanguage = 'ar';
const t = translations[currentLanguage];

export function MobileWalletPaymentDialog({ isOpen, onOpenChange, amountUSD, wallet, onConfirm }: MobileWalletPaymentDialogProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);
  
  const details = useMemo(() => walletDetails[wallet], [wallet]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(details.identifier);
    setHasCopied(true);
    toast({ title: t.copied, duration: 2000 });
    setTimeout(() => setHasCopied(false), 2500);
  }, [toast, details.identifier]);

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
            {`Please send exactly ${amountUSD.toFixed(2)} USD to the payment ID below.`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
           {wallet === 'Zain Cash' && (
             <>
              <div>
                <label htmlFor="payment-id" className="text-xs font-semibold text-muted-foreground">{t.paymentId}</label>
                <div className="flex items-center gap-2 mt-1">
                    <Input id="payment-id" readOnly value={details.identifier} className="bg-background text-sm truncate" />
                    <Button variant="outline" size="icon" onClick={handleCopy}>
                        {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-2">{t.scanQr}</p>
                <div className="bg-white p-2 rounded-lg inline-block border">
                  <Image src={details.qrImageUrl} alt={`${wallet} QR Code`} width={180} height={180} />
                </div>
              </div>
            </>
           )}

          <div className="p-3 border-l-4 border-primary bg-primary/10 rounded-r-lg text-primary-foreground">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5 text-primary"/>
              <div>
                <h4 className="font-semibold">{t.warningTitle}</h4>
                <ul className="text-xs list-disc pl-4 mt-1 space-y-1">
                  {details.instructions[currentLanguage].map((instruction, i) => <li key={i}>{instruction}</li>)}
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
