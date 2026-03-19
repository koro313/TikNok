
"use client";

import React, { useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Mail, 
  Smartphone, 
  Facebook, 
  Twitter, 
  Chrome, 
  Apple, 
  ChevronRight, 
  ArrowLeft,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type AuthStep = 'options' | 'input' | 'verify' | 'success';
type AuthMethod = 'email' | 'phone' | 'facebook' | 'twitter' | 'google';

const translations = {
  ar: {
    title: "انضم إلى TikNok",
    description: "قم بإنشاء حسابك لبدء مشاركة فيديوهاتك والتفاعل مع المبدعين.",
    continueWithEmail: "استخدام البريد الإلكتروني",
    continueWithPhone: "استخدام رقم الهاتف",
    continueWithFacebook: "المتابعة باستخدام فيسبوك",
    continueWithTwitter: "المتابعة باستخدام تويتر",
    continueWithGoogle: "المتابعة باستخدام جوجل",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "رقم الهاتف",
    emailPlaceholder: "example@mail.com",
    phonePlaceholder: "07xxxxxxxx",
    next: "التالي",
    back: "رجوع",
    verifyTitle: "أدخل رمز التحقق",
    verifyDescription: "لقد أرسلنا رمزاً مكوناً من 6 أرقام إلى {target}. يرجى إدخاله أدناه للتوثيق.",
    verifyPlaceholder: "- - - - - -",
    verifyBtn: "توثيق الحساب",
    resend: "إعادة إرسال الرمز",
    successTitle: "تم التسجيل بنجاح!",
    successDescription: "أهلاً بك في عالم TikNok! يمكنك الآن الاستمتاع بكافة الميزات.",
    startExploring: "ابدأ الاستكشاف",
    terms: "بالاستمرار، أنت توافق على شروط الخدمة وسياسة الخصوصية الخاصة بنا.",
  }
};

const t = translations.ar;

export function AuthOnboardingDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (open: boolean) => void }) {
  const [step, setStep] = useState<AuthStep>('options');
  const [method, setMethod] = useState<AuthMethod | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsRecording] = useState(false);
  const { toast } = useToast();

  const handleMethodSelect = (selectedMethod: AuthMethod) => {
    if (selectedMethod === 'email' || selectedMethod === 'phone') {
      setMethod(selectedMethod);
      setStep('input');
    } else {
      // Social login simulation
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setStep('success');
      }, 1500);
    }
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue) return;
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setStep('verify');
    }, 1000);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setStep('success');
    }, 1500);
  };

  const handleFinalSuccess = () => {
    // Save registration state to localStorage so it doesn't show again
    localStorage.setItem('isRegistered', 'true');
    onOpenChange(false);
  };

  const handleClose = () => {
    if (step === 'success') {
      handleFinalSuccess();
    } else {
      toast({
        title: "يرجى إكمال التسجيل",
        description: "يجب عليك إنشاء حساب للوصول الكامل إلى التطبيق.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-background border-none shadow-2xl rounded-2xl" dir="rtl">
        <div className="p-6">
          {step !== 'options' && step !== 'success' && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-4 top-4 rounded-full" 
              onClick={() => setStep(step === 'verify' ? 'input' : 'options')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}

          <div className="text-center space-y-2 mb-8 mt-4">
            <DialogTitle className="text-2xl font-bold text-primary">{t.title}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {step === 'success' ? t.successDescription : t.description}
            </DialogDescription>
          </div>

          {step === 'options' && (
            <div className="space-y-3">
              <AuthOptionButton 
                icon={<Mail className="h-5 w-5" />} 
                label={t.continueWithEmail} 
                onClick={() => handleMethodSelect('email')}
              />
              <AuthOptionButton 
                icon={<Smartphone className="h-5 w-5" />} 
                label={t.continueWithPhone} 
                onClick={() => handleMethodSelect('phone')}
              />
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-muted"></span></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">أو عبر</span></div>
              </div>
              <AuthOptionButton 
                icon={<Facebook className="h-5 w-5 text-[#1877F2]" />} 
                label={t.continueWithFacebook} 
                onClick={() => handleMethodSelect('facebook')}
              />
              <AuthOptionButton 
                icon={<Chrome className="h-5 w-5" />} 
                label={t.continueWithGoogle} 
                onClick={() => handleMethodSelect('google')}
              />
              <AuthOptionButton 
                icon={<Twitter className="h-5 w-5 text-[#1DA1F2]" />} 
                label={t.continueWithTwitter} 
                onClick={() => handleMethodSelect('twitter')}
              />
              <p className="text-[10px] text-center text-muted-foreground mt-6 leading-relaxed">
                {t.terms}
              </p>
            </div>
          )}

          {step === 'input' && (
            <form onSubmit={handleInputSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="auth-input">{method === 'email' ? t.emailLabel : t.phoneLabel}</Label>
                <Input 
                  id="auth-input"
                  type={method === 'email' ? 'email' : 'tel'} 
                  placeholder={method === 'email' ? t.emailPlaceholder : t.phonePlaceholder}
                  className="h-12 text-lg text-center"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg font-bold" disabled={isProcessing}>
                {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : t.next}
              </Button>
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleVerifySubmit} className="space-y-6">
              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  {t.verifyDescription.replace('{target}', inputValue)}
                </p>
                <Input 
                  type="text" 
                  placeholder={t.verifyPlaceholder}
                  className="h-14 text-3xl font-bold tracking-[1rem] text-center border-2 border-primary/30 focus:border-primary"
                  maxLength={6}
                  required
                />
                <button type="button" className="text-xs font-semibold text-primary hover:underline">
                  {t.resend}
                </button>
              </div>
              <Button type="submit" className="w-full h-12 text-lg font-bold" disabled={isProcessing}>
                {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : t.verifyBtn}
              </Button>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center space-y-6 py-4">
              <div className="flex justify-center">
                <div className="h-20 w-20 rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-12 w-12 text-green-500 animate-in zoom-in duration-300" />
                </div>
              </div>
              <h3 className="text-xl font-bold">{t.successTitle}</h3>
              <Button onClick={handleFinalSuccess} className="w-full h-12 text-lg font-bold">
                {t.startExploring}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AuthOptionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <Button 
      variant="outline" 
      className="w-full h-12 justify-start gap-4 px-4 hover:bg-muted border-border font-medium text-sm sm:text-base relative group overflow-hidden"
      onClick={onClick}
    >
      <div className="flex-shrink-0">{icon}</div>
      <span className="flex-1 text-right">{label}</span>
      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
    </Button>
  );
}
