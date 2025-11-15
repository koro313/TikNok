
"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";
import type { User } from '@/lib/types';
import { Copy, Save } from 'lucide-react';

interface QrCodeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  user: User;
  currentLanguage?: 'ar' | 'en';
}

const qrCodeDialogTranslations = {
  dialogTitle: { en: 'Share Your Profile', ar: 'شارك ملفك الشخصي' },
  dialogDescription: { en: 'Others can scan this QR code with their camera to view your profile.', ar: 'يمكن للآخرين مسح رمز الاستجابة السريعة هذا بكاميراتهم لعرض ملفك الشخصي.' },
  scanToFollow: { en: 'Scan to follow me on TikNok', ar: 'امسح الرمز لمتابعتي على TikNok' },
  copyLink: { en: 'Copy Link', ar: 'نسخ الرابط' },
  saveImage: { en: 'Save Image', ar: 'حفظ الصورة' },
  linkCopiedSuccess: { en: 'Profile link copied!', ar: 'تم نسخ رابط الملف الشخصي!' },
  saveImageInfoTitle: { en: 'Save QR Code', ar: 'حفظ رمز QR' },
  saveImageInfoDesc: { en: 'Right-click (or long-press on mobile) on the QR code and select "Save Image As...".', ar: 'انقر بزر الماوس الأيمن (أو اضغط لفترة طويلة على الهاتف المحمول) على رمز الاستجابة السريعة وحدد "حفظ الصورة باسم...".' },
};

export function QrCodeDialog({ isOpen, onOpenChange, user, currentLanguage = 'ar' }: QrCodeDialogProps) {
  const { toast } = useToast();
  const [profileUrl, setProfileUrl] = React.useState('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      setProfileUrl(`${window.location.origin}/profile?userId=${user.id}`);
    }
  }, [user.id]);
  
  const qrCodeApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(profileUrl)}&ecc=H&margin=0`;

  const handleCopyLink = () => {
    if (profileUrl) {
      navigator.clipboard.writeText(profileUrl);
      toast({
        title: qrCodeDialogTranslations.linkCopiedSuccess[currentLanguage],
      });
    }
  };
  
  const handleSaveImage = () => {
    toast({
      title: qrCodeDialogTranslations.saveImageInfoTitle[currentLanguage],
      description: qrCodeDialogTranslations.saveImageInfoDesc[currentLanguage],
      duration: 5000,
    });
  };

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs bg-card text-card-foreground border-border shadow-xl rounded-lg" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader className="text-center items-center">
          <DialogTitle className="text-lg font-headline text-primary">{qrCodeDialogTranslations.dialogTitle[currentLanguage]}</DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {qrCodeDialogTranslations.dialogDescription[currentLanguage]}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center justify-center p-4 my-2 bg-background rounded-lg border border-border/50">
            <div className="relative">
                 {profileUrl && (
                    <img
                        src={qrCodeApiUrl}
                        alt={`QR code for ${user.username}`}
                        width={220}
                        height={220}
                        className="rounded-md object-contain"
                    />
                )}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center z-10 pointer-events-none">
                    <Avatar className="h-16 w-16 border-4 border-background bg-background shadow-lg">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.substring(0, 1)}</AvatarFallback>
                    </Avatar>
                </div>
            </div>
            
            <p className="mt-4 font-bold text-lg text-foreground">@{user.username}</p>
            <p className="mt-1 text-sm text-muted-foreground text-center">
              {qrCodeDialogTranslations.scanToFollow[currentLanguage]}
            </p>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={handleCopyLink} disabled={!profileUrl}>
                <Copy className="mr-2 h-4 w-4" />
                {qrCodeDialogTranslations.copyLink[currentLanguage]}
            </Button>
            <Button variant="outline" onClick={handleSaveImage}>
                <Save className="mr-2 h-4 w-4" />
                {qrCodeDialogTranslations.saveImage[currentLanguage]}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
