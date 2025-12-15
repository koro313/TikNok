
"use client";

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Wallet, DollarSign, ShoppingCart, Gift, Info, HelpCircle, Sparkles, History, CreditCard, Bitcoin, Smartphone, Send, Star, ShieldCheck, Landmark, UserSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TransactionHistory } from '@/components/balance/TransactionHistory';
import { LiveGiftItem } from '@/components/balance/LiveGiftItem';
import { mockTransactions } from '@/data/mockTransactions';
import { mockLiveGifts } from '@/data/mockLiveGifts';
import type { Transaction, LiveGift } from '@/lib/types';
import { HCoinIcon } from '@/components/ui/h-coin-icon';
import { ClientFormattedNumber } from '@/components/ui/ClientFormattedNumber';
import { PaymentMethodDialog } from '@/components/balance/PaymentMethodDialog';
import { SwigMasterIcon } from '@/components/ui/swig-master-icon';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"


const currentLanguage: 'ar' | 'en' = 'ar';

const balanceTranslations = {
  pageTitle: { en: "Balance", ar: "الرصيد" },
  backToProfile: { en: "Back to Profile", ar: "العودة إلى الملف الشخصي" },
  usdBalance: { en: "USD Balance", ar: "رصيد USD" },
  appCurrencySectionTitle: { en: "H Koin Holdings", ar: "مقتنيات H Koin" },
  currency: { en: "Currency", ar: "العملة" },
  logo: { en: "Logo", ar: "الشعار" },
  currentPriceUSD: { en: "Value per Unit (USD)", ar: "قيمة الوحدة (USD)" },
  yourHoldings: { en: "Your Holdings", ar: "مقتنياتك" },
  totalValueUSD: { en: "Total Value (USD)", ar: "القيمة الإجمالية (USD)" },
  tiknokKoin: { en: "H Koin", ar: "H Koin" },
  buyTNKTitle: { en: "Buy", ar: "شراء" },
  exchangeRate: { en: "Exchange Rate:", ar: "سعر الصرف:" },
  oneUSDgets: { en: "$1 USD = 100 (Base)", ar: "١ USD = ١٠٠ (أساسي)" },
  amountUSD: { en: "Amount in USD to Spend", ar: "المبلغ بـ USD للإنفاق" },
  youWillReceive: { en: "You will receive:", ar: "ستحصل على:" },
  appCurrencyAmount: { en: "{amount}", ar: "{amount}" },
  buyNow: { en: "Buy Now", ar: "اشترِ الآن" },
  bonusAppliedNote: { en: "A 25% bonus is applied to all purchases of $10 or more!", ar: "يتم تطبيق مكافأة 25% على جميع المشتريات بقيمة 10 USD أو أكثر!" },
  howToUseTNKTitle: { en: "How to Use Your", ar: "كيفية استخدام" },
  supportCreators: { en: "Support your favorite creators directly.", ar: "ادعم مبدعينك المفضلين مباشرة." },
  sendGifts: { en: "Buy and send awesome gifts during LIVE broadcasts.", ar: "اشترِ وأرسل هدايا رائعة أثناء البث المباشر." },
  learnMoreGifts: { en: "Learn more about Gifts", ar: "اعرف المزيد عن الهدايا" },
  buySuccessTitle: { en: "Purchase Successful (Demo)", ar: "تم الشراء بنجاح (تجريبي)"},
  buySuccessDescWithBonus: { en: "{amountAppCurrency} {coinName} (including 25% bonus) added to your balance for {amountUSD} USD via {paymentMethod}.", ar: "تمت إضافة {amountAppCurrency} {coinName} (شاملة مكافأة 25%) إلى رصيدك مقابل {amountUSD} USD عبر {paymentMethod}." },
  helpAndNotesTitle: { en: "Help & Notes", ar: "المساعدة والملاحظات" },
  helpAndNotesDesc: { en: "Find answers to common questions and important notes about your balance and transactions.", ar: "ابحث عن إجابات للأسئلة الشائعة وملاحظات هامة حول رصيدك ومعاملاتك." },
  getSupport: { en: "Get Support", ar: "احصل على الدعم" },
  quickPurchaseBundles: { en: "Quick Purchase Bundles", ar: "باقات الشراء السريع" },
  includesBonus: { en: "(Includes 25% Bonus!)", ar: "(يشمل 25% إضافية!)" },
  buyAmountUSD: { en: "Buy for {amount} USD", ar: "اشترِ مقابل {amount} USD" },
  customAmountPurchase: { en: "Or Custom Amount", ar: "أو مبلغ مخصص" },
  amountUSDLabelWithLimits: { en: "Amount in USD (Min: $10, Max: $10,000)", ar: "المبلغ بالدولار الأمريكي (الحد الأدنى: 10 دولار، الحد الأقصى: 10,000 دولار)" },
  invalidAmountTitle: { en: "Invalid Amount", ar: "مبلغ غير صالح" },
  invalidAmountDesc: { en: "Please enter a valid USD amount.", ar: "الرجاء إدخال مبلغ صحيح بالدولار." },
  invalidAmountDescMin: { en: "Minimum purchase amount is $10.", ar: "الحد الأدنى لمبلغ الشراء هو 10 USD." },
  invalidAmountDescMax: { en: "Maximum purchase amount is $10,000.", ar: "الحد الأقصى لمبلغ الشراء هو 10,000 USD." },
  youWillReceiveWithBonus: { en: "You will receive (incl. 25% bonus):", ar: "ستحصل على (شامل مكافأة 25%):" },
  purchaseHistoryTitle: { en: "Purchase History", ar: "سجل المشتريات" },
  transactionDate: { en: "Date", ar: "التاريخ" },
  transactionDescription: { en: "Description", ar: "الوصف" },
  purchaseDescription: { en: "Purchase of {coinName} ({amount} USD package)", ar: "شراء {coinName} (باقة {amount} USD)" },
  transactionAppCurrency: { en: "H Koin Amount", ar: "مبلغ H Koin" },
  transactionUSDAmount: { en: "USD Amount", ar: "مبلغ USD" },
  transactionStatus: { en: "Status", ar: "الحالة" },
  noTransactionsFound: { en: "No purchases found.", ar: "لم يتم العثور على أي مشتريات." },
  statusSuccessful: { en: "Successful", ar: "ناجحة" },
  statusFailed: { en: "Failed", ar: "فاشلة" },
  statusPending: { en: "Pending", ar: "قيد الانتظار" },
  popularGiftsTitle: { en: "Popular Gifts", ar: "هدايا شائعة" },
  giftRose: { en: "Rose", ar: "وردة" },
  giftHeart: { en: "Heart", ar: "قلب" },
  giftIceCream: { en: "Ice Cream", ar: "آيس كريم" },
  giftPanda: { en: "Panda", ar: "باندا" },
  giftDiamond: { en: "Diamond", ar: "ماسة" },
  giftSportsCar: { en: "Sports Car", ar: "سيارة رياضية" },
  giftSmallLion: { en: "Small Lion", ar: "أسد صغير" },
  giftLargeLion: { en: "Large Lion", ar: "أسد كبير" },
  giftLogoSunglasses: { en: "Logo Sunglasses", ar: "نظارات شعار" },
  giftPrivateJet: { en: "Private Jet", ar: "طائرة خاصة" },
  giftAnniversaryLogo: { en: "1st Anniversary", ar: "الذكرى السنوية الأولى" },
  giftPrivateYacht: { en: "Private Yacht", ar: "يخت خاص" },
  giftCruiseShip: { en: "Cruise Ship", ar: "سفينة سياحية" },
  giftFireDragon: { en: "Fire Dragon", ar: "تنين ناري" },
  giftLegendaryDragon: { en: "Legendary Dragon", ar: "تنين أسطوري" },
  sendGiftButton: { en: "Send", ar: "إرسال" },
  hKoinCurrencyShort: { en: 'HK', ar: 'هـ.ك' },
  giftSentToastTitle: { en: "Gift Sent (Demo)", ar: "تم إرسال الهدية (تجريبي)" },
  giftSentToastDesc: { en: "You sent a {giftName} for {giftPrice} H Koin!", ar: "لقد أرسلت {giftName} مقابل {giftPrice} هـ.ك!" },
  paymentMethodsTitle: { en: "Accepted Payment Methods", ar: "طرق الدفع المقبولة" },
  paymentMethodsDesc: { en: "Securely purchase H Koins using your preferred method.", ar: "اشترِ H Koins بأمان باستخدام طريقتك المفضلة." },
  bankCards: { en: "Bank Cards", ar: "البطاقات المصرفية" },
  mobileWallets: { en: "Mobile Wallets", ar: "المحافظ الإلكترونية" },
  crypto: { en: "Cryptocurrency", ar: "العملات الرقمية" },
  comingSoon: { en: "Coming Soon", ar: "قريباً" },
  featurePlaceholder: { en: "This feature is under development.", ar: "هذه الميزة قيد التطوير." },
  paymentDialogTitle: { en: "Select Payment Method", ar: "اختر طريقة الدفع" },
  paymentDialogDescription: { en: "Choose how you'd like to complete your purchase of {amount} USD.", ar: "اختر كيف تود إتمام عملية الشراء بقيمة {amount} دولار أمريكي." },
  bankTransfer: { en: "Bank Transfer", ar: "تحويل بنكي" },
  exclusiveAgents: { en: "Exclusive Agents", ar: "الوكلاء الحصريون" },
  payNow: { en: "Pay Now", ar: "ادفع الآن" },
  // New translations for dialogs
  learnMoreGiftsTitle: { en: "About Gifts", ar: "عن الهدايا" },
  learnMoreGiftsDesc: { en: "Gifts are virtual items you can send to creators during their LIVE videos to show your appreciation. Gifts are purchased using H Koins.", ar: "الهدايا هي عناصر افتراضية يمكنك إرسالها إلى المبدعين أثناء مقاطع الفيديو المباشرة الخاصة بهم لإظهار تقديرك. يتم شراء الهدايا باستخدام H Koins." },
  getSupportTitle: { en: "Support Center", ar: "مركز الدعم" },
  getSupportDesc: { en: "For any issues with your balance, purchases, or transactions, please contact our support team at support@example.com. Our team is available 24/7 to assist you.", ar: "لأية مشاكل تتعلق برصيدك أو مشترياتك أو معاملاتك ، يرجى الاتصال بفريق الدعم لدينا على support@example.com. فريقنا متاح على مدار الساعة طوال أيام الأسبوع لمساعدتك." },
  ok: { en: "OK", ar: "حسنًا" },
};

interface AppCurrencyInfo {
  name: string;
  symbol: string;
  logoIcon: React.ElementType;
  pricePerUnitUSD: number;
  userHoldings: number;
}

const BASE_APP_CURRENCY_UNITS_PER_USD = 100;
const BONUS_PERCENTAGE = 0.25; // 25%
const MIN_PURCHASE_USD = 10;
const MAX_PURCHASE_USD = 10000;

const calculateAppCurrencyToReceive = (amountUSD: number): string => {
  if (amountUSD < MIN_PURCHASE_USD) return '0';
  const baseUnits = amountUSD * BASE_APP_CURRENCY_UNITS_PER_USD;
  const bonusUnits = baseUnits * BONUS_PERCENTAGE;
  return (baseUnits + bonusUnits).toFixed(0);
};

const initialAppCurrency: AppCurrencyInfo = {
  name: balanceTranslations.tiknokKoin[currentLanguage],
  symbol: '𝓗',
  logoIcon: HCoinIcon,
  pricePerUnitUSD: 1 / BASE_APP_CURRENCY_UNITS_PER_USD,
  userHoldings: 2500000,
};

const quickBuyOptions = [10, 20, 50, 100, 200, 500, 1000, 2000];

const BalancePage = () => {
  const { toast } = useToast();
  const [appCurrencyInfo, setAppCurrencyInfo] = React.useState<AppCurrencyInfo>(initialAppCurrency);
  const [usdToSpend, setUsdToSpend] = React.useState('');
  const [userTransactions, setUserTransactions] = React.useState<Transaction[]>(mockTransactions);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [purchaseAmount, setPurchaseAmount] = useState(0);
  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);
  const [infoDialogContent, setInfoDialogContent] = useState({ title: '', description: '' });


  const appCurrencyHoldingsValueUSD = appCurrencyInfo.userHoldings * appCurrencyInfo.pricePerUnitUSD;
  const appCurrencyToReceive = usdToSpend ? calculateAppCurrencyToReceive(parseFloat(usdToSpend)) : '0';
  
  const handleInitiatePurchase = useCallback((amount?: number) => {
    const finalAmountUSD = amount || parseFloat(usdToSpend);

    if (isNaN(finalAmountUSD) || finalAmountUSD <= 0) {
      toast({
        variant: "destructive",
        title: balanceTranslations.invalidAmountTitle[currentLanguage],
        description: balanceTranslations.invalidAmountDesc[currentLanguage],
        duration: 3000,
      });
      return;
    }

    if (finalAmountUSD < MIN_PURCHASE_USD) {
      toast({
        variant: "destructive",
        title: balanceTranslations.invalidAmountTitle[currentLanguage],
        description: balanceTranslations.invalidAmountDescMin[currentLanguage],
        duration: 3000,
      });
      return;
    }

    if (finalAmountUSD > MAX_PURCHASE_USD) {
      toast({
        variant: "destructive",
        title: balanceTranslations.invalidAmountTitle[currentLanguage],
        description: balanceTranslations.invalidAmountDescMax[currentLanguage],
        duration: 3000,
      });
      return;
    }

    setPurchaseAmount(finalAmountUSD);
    setIsPaymentDialogOpen(true);
  }, [usdToSpend, toast]);

  const handleConfirmPurchase = useCallback((paymentMethod: string) => {
    // If the method is crypto, the specific crypto dialog will handle the final toast.
    // For other methods, we show the success toast here.
    if (paymentMethod.toLowerCase().includes('usdt')) {
        setIsPaymentDialogOpen(false);
        // The confirmation toast for crypto is handled in CryptoPaymentDialog after user action.
        return;
    }
    
    const receivedAmount = calculateAppCurrencyToReceive(purchaseAmount);
    const transactionDescription = balanceTranslations.purchaseDescription[currentLanguage]
        .replace("{coinName}", appCurrencyInfo.name)
        .replace("{amount}", String(purchaseAmount));

    const newTransaction: Transaction = {
      id: `txn_${Date.now()}`,
      date: new Date().toISOString(),
      description: transactionDescription,
      amountAppCurrency: parseFloat(receivedAmount),
      amountUSD: -purchaseAmount,
      status: paymentMethod === 'USDT (TRC20)' ? 'pending' : 'successful',
      type: 'purchase',
    };
    
    setUserTransactions(prev => [newTransaction, ...prev]);

    if (newTransaction.status === 'successful') {
        setAppCurrencyInfo(prev => ({ ...prev, userHoldings: prev.userHoldings + parseFloat(receivedAmount) }));
        toast({
          title: balanceTranslations.buySuccessTitle[currentLanguage],
          description: (balanceTranslations.buySuccessDescWithBonus[currentLanguage]
            .replace("{amountAppCurrency}", receivedAmount)
            .replace("{coinName}", appCurrencyInfo.name)
            .replace("{amountUSD}", purchaseAmount.toFixed(2))
            .replace("{paymentMethod}", paymentMethod)),
          duration: 4000,
        });
    }
    
    setUsdToSpend('');
    setIsPaymentDialogOpen(false);
  }, [toast, purchaseAmount, appCurrencyInfo]);
  
  const handleSendGift = useCallback((gift: LiveGift) => {
    const giftName = balanceTranslations[gift.nameKey as keyof typeof balanceTranslations][currentLanguage];
    toast({
      title: balanceTranslations.giftSentToastTitle[currentLanguage],
      description: balanceTranslations.giftSentToastDesc[currentLanguage].replace('{giftName}', giftName).replace('{giftPrice}', gift.priceHCoins.toString()),
      duration: 3000,
    });
  }, [toast]);
  
  const handleShowInfoDialog = useCallback((titleKey: keyof typeof balanceTranslations, descriptionKey: keyof typeof balanceTranslations) => {
    setInfoDialogContent({
      title: balanceTranslations[titleKey][currentLanguage],
      description: balanceTranslations[descriptionKey][currentLanguage]
    });
    setIsInfoDialogOpen(true);
  }, []);

  const handleCustomAmountBuy = useCallback(() => {
    handleInitiatePurchase();
  }, [handleInitiatePurchase]);

  const handleQuickBuy = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const amount = Number(event.currentTarget.dataset.amount);
    if (!isNaN(amount) && amount > 0) {
      handleInitiatePurchase(amount);
    }
  }, [handleInitiatePurchase]);

  const handleLearnMoreGifts = useCallback(() => {
    handleShowInfoDialog('learnMoreGiftsTitle', 'learnMoreGiftsDesc');
  }, [handleShowInfoDialog]);

  const handleGetSupport = useCallback(() => {
    handleShowInfoDialog('getSupportTitle', 'getSupportDesc');
  }, [handleShowInfoDialog]);

  return (
    <>
    <div className="flex flex-col min-h-screen bg-background text-foreground" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/profile/me" className="text-primary hover:text-primary/80" aria-label={balanceTranslations.backToProfile[currentLanguage]}>
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-xl font-headline text-primary flex items-center gap-2">
              <Wallet className="h-6 w-6" />
              {balanceTranslations.pageTitle[currentLanguage]}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-8">
        <section>
          <h2 className="text-2xl font-headline text-primary mb-4 flex items-center gap-2">
            <HCoinIcon className="h-6 w-6" />
            {balanceTranslations.appCurrencySectionTitle[currentLanguage]}
          </h2>
          <Card className="overflow-hidden shadow-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{balanceTranslations.currency[currentLanguage]}</TableHead>
                  <TableHead className="text-center">{balanceTranslations.logo[currentLanguage]}</TableHead>
                  <TableHead className="text-right rtl:text-left">{balanceTranslations.currentPriceUSD[currentLanguage]}</TableHead>
                  <TableHead className="text-right rtl:text-left">{balanceTranslations.yourHoldings[currentLanguage]}</TableHead>
                  <TableHead className="text-right rtl:text-left">{balanceTranslations.totalValueUSD[currentLanguage]}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">{appCurrencyInfo.name}</TableCell>
                  <TableCell className="flex justify-center items-center">
                    <HCoinIcon className="h-6 w-6" />
                  </TableCell>
                  <TableCell className="text-right rtl:text-left">$<ClientFormattedNumber value={appCurrencyInfo.pricePerUnitUSD} options={{ minimumFractionDigits: 4, maximumFractionDigits: 4 }} /></TableCell>
                  <TableCell className="text-right rtl:text-left text-accent">
                    <div className="flex items-center justify-end rtl:justify-start gap-1">
                      <ClientFormattedNumber value={appCurrencyInfo.userHoldings} />
                      <HCoinIcon className="h-4 w-4" />
                    </div>
                  </TableCell>
                  <TableCell className="text-right rtl:text-left font-semibold text-accent">$<ClientFormattedNumber value={appCurrencyHoldingsValueUSD} options={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} /></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </section>

        <Separator />

        <section>
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-headline text-primary flex items-center gap-2">
                <ShoppingCart className="h-6 w-6" />
                {balanceTranslations.buyTNKTitle[currentLanguage]} <HCoinIcon className="h-6 w-6 -ml-1" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <DollarSign className="h-4 w-4" />
                <AlertTitle>{balanceTranslations.exchangeRate[currentLanguage]}</AlertTitle>
                <AlertDescription className="flex items-center gap-1">
                    {balanceTranslations.oneUSDgets[currentLanguage].split('=')[0]} = {balanceTranslations.oneUSDgets[currentLanguage].split('=')[1].trim().split(' ')[0]}
                    <HCoinIcon className="h-4 w-4" /> ({currentLanguage === 'ar' ? 'أساسي' : 'Base'})
                </AlertDescription>
              </Alert>
              
              <div>
                <h3 className="text-md font-semibold text-foreground mb-2 flex items-center gap-1">
                  <Sparkles className="h-5 w-5 text-accent" />
                  {balanceTranslations.quickPurchaseBundles[currentLanguage]}
                </h3>
                <p className="text-xs text-muted-foreground mb-3">{balanceTranslations.includesBonus[currentLanguage]}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
                  {quickBuyOptions.map((amount) => (
                    <Button
                      key={amount}
                      data-amount={amount}
                      className="flex flex-col h-auto py-3 items-center justify-center shadow hover:shadow-md transition-colors bg-transparent text-primary border border-primary hover:bg-primary/10"
                      onClick={handleQuickBuy}
                    >
                      <span className="text-sm font-bold">
                        {balanceTranslations.buyAmountUSD[currentLanguage].replace("{amount}", String(amount))}
                      </span>
                      <div className="text-xs text-accent flex items-center gap-1">
                        {balanceTranslations.appCurrencyAmount[currentLanguage].replace("{amount}", "")}
                        <ClientFormattedNumber value={parseInt(calculateAppCurrencyToReceive(amount))} />
                        <HCoinIcon className="h-3 w-3" />
                      </div>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-md font-semibold text-foreground mb-2">{balanceTranslations.customAmountPurchase[currentLanguage]}</h3>
                <Label htmlFor="usd-amount" className="text-sm font-medium text-foreground">
                  {balanceTranslations.amountUSDLabelWithLimits[currentLanguage]}
                </Label>
                <Input
                  type="number"
                  id="usd-amount"
                  value={usdToSpend}
                  onChange={(e) => setUsdToSpend(e.target.value)}
                  placeholder="e.g., 50"
                  min={MIN_PURCHASE_USD.toString()}
                  max={MAX_PURCHASE_USD.toString()}
                  className="mt-1"
                />
              </div>
              {parseFloat(usdToSpend) >= MIN_PURCHASE_USD && (
                <div className="text-sm text-foreground flex items-center gap-1">
                  {balanceTranslations.youWillReceiveWithBonus[currentLanguage]}
                  <div className="font-semibold text-accent flex items-center gap-1">
                    {balanceTranslations.appCurrencyAmount[currentLanguage].replace("{amount}", "")}
                    <ClientFormattedNumber value={parseInt(appCurrencyToReceive)} />
                    <HCoinIcon className="h-4 w-4" />
                  </div>
                </div>
              )}
              <p className="text-xs text-muted-foreground">{balanceTranslations.bonusAppliedNote[currentLanguage]}</p>
            </CardContent>
            <CardFooter>
              <Button onClick={handleCustomAmountBuy} className="w-full" disabled={!usdToSpend || parseFloat(usdToSpend) < MIN_PURCHASE_USD || parseFloat(usdToSpend) > MAX_PURCHASE_USD}>
                <ShoppingCart className="mr-2 rtl:ml-2 h-4 w-4" />
                {balanceTranslations.buyNow[currentLanguage]} <HCoinIcon className="h-4 w-4 ml-1" />
              </Button>
            </CardFooter>
          </Card>
        </section>

        <Separator />
        
        <section>
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-headline text-primary flex items-center gap-2">
                <ShieldCheck className="h-6 w-6" />
                {balanceTranslations.paymentMethodsTitle[currentLanguage]}
              </CardTitle>
              <CardDescription>{balanceTranslations.paymentMethodsDesc[currentLanguage]}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-md mb-2 flex items-center gap-2"><CreditCard className="h-5 w-5 text-primary" />{balanceTranslations.bankCards[currentLanguage]}</h4>
                <div className="flex items-center gap-4 pl-7">
                  <span className="text-sm font-medium">Visa, MasterCard</span>
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-md mb-2 flex items-center gap-2"><Smartphone className="h-5 w-5 text-primary" />{balanceTranslations.mobileWallets[currentLanguage]}</h4>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-7">
                  <span className="text-sm font-medium">Zain Cash</span>
                  <span className="text-sm font-medium">Asia Hawala</span>
                   <span className="text-sm font-medium flex items-center gap-1.5"><SwigMasterIcon className="h-4 w-4"/>Swig Master</span>
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-md mb-2 flex items-center gap-2"><Bitcoin className="h-5 w-5 text-primary" />{balanceTranslations.crypto[currentLanguage]}</h4>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-7">
                  <span className="text-sm font-medium">Bitcoin</span>
                  <span className="text-sm font-medium">Ethereum</span>
                   <span className="text-sm font-medium">USDT</span>
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-md mb-2 flex items-center gap-2"><Landmark className="h-5 w-5 text-primary" />{balanceTranslations.bankTransfer[currentLanguage]}</h4>
                <div className="flex items-center gap-4 pl-7">
                  <span className="text-sm font-medium text-muted-foreground">{balanceTranslations.comingSoon[currentLanguage]}</span>
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-md mb-2 flex items-center gap-2"><UserSquare className="h-5 w-5 text-primary" />{balanceTranslations.exclusiveAgents[currentLanguage]}</h4>
                 <div className="flex items-center gap-4 pl-7">
                  <span className="text-sm font-medium text-muted-foreground">{balanceTranslations.comingSoon[currentLanguage]}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        <section>
          <h2 className="text-2xl font-headline text-primary mb-4 flex items-center gap-2">
            <History className="h-6 w-6" />
            {balanceTranslations.purchaseHistoryTitle[currentLanguage]}
          </h2>
          <Card className="shadow-md">
            <CardContent className="p-0">
              <TransactionHistory
                transactions={userTransactions.filter(t => t.type === 'purchase' || t.type === 'bonus')}
                currentLanguage={currentLanguage}
                translations={{
                  date: balanceTranslations.transactionDate[currentLanguage],
                  description: balanceTranslations.transactionDescription[currentLanguage],
                  appCurrencyAmount: balanceTranslations.transactionAppCurrency[currentLanguage],
                  usdAmount: balanceTranslations.transactionUSDAmount[currentLanguage],
                  status: balanceTranslations.transactionStatus[currentLanguage],
                  noTransactions: balanceTranslations.noTransactionsFound[currentLanguage],
                  statusSuccessful: balanceTranslations.statusSuccessful[currentLanguage],
                  statusFailed: balanceTranslations.statusFailed[currentLanguage],
                  statusPending: balanceTranslations.statusPending[currentLanguage],
                }}
              />
            </CardContent>
             {userTransactions.length > 0 && (
              <CardFooter className="pt-4 text-xs text-muted-foreground justify-center">
                {currentLanguage === 'ar' ? 'يتم عرض أحدث المشتريات أولاً.' : 'Most recent purchases are shown first.'}
              </CardFooter>
            )}
          </Card>
        </section>

        <Separator />

        <section>
           <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="text-xl font-headline text-primary flex items-center gap-2">
                    <Info className="h-6 w-6" />
                    {balanceTranslations.howToUseTNKTitle[currentLanguage]} <HCoinIcon className="h-6 w-6 -ml-1" />
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                    <HCoinIcon className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <p className="text-sm text-foreground">{balanceTranslations.supportCreators[currentLanguage]}</p>
                </div>
                
                <div className="flex items-start gap-3">
                    <Gift className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div className="flex-1">
                        <p className="text-sm text-foreground">{balanceTranslations.sendGifts[currentLanguage]}</p>
                        <div className="mt-3">
                            <h4 className="text-md font-semibold text-primary mb-3 flex items-center gap-2">
                                <Star className="h-5 w-5 text-primary" />
                                {balanceTranslations.popularGiftsTitle[currentLanguage]}
                            </h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                {mockLiveGifts.map((gift) => (
                                    <LiveGiftItem
                                        key={gift.id}
                                        gift={gift}
                                        currentLanguage={currentLanguage}
                                        onSend={handleSendGift}
                                        translations={{
                                            giftName: balanceTranslations[gift.nameKey as keyof typeof balanceTranslations][currentLanguage],
                                            sendGiftButton: balanceTranslations.sendGiftButton[currentLanguage],
                                            hKoinCurrencyShort: balanceTranslations.hKoinCurrencyShort[currentLanguage],
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="outline" className="w-full" onClick={handleLearnMoreGifts}>
                    {balanceTranslations.learnMoreGifts[currentLanguage]}
                </Button>
            </CardFooter>
           </Card>
        </section>

        <Separator />

        <section>
            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle className="text-xl font-headline text-primary flex items-center gap-2">
                        <HelpCircle className="h-6 w-6" />
                        {balanceTranslations.helpAndNotesTitle[currentLanguage]}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{balanceTranslations.helpAndNotesDesc[currentLanguage]}</p>
                </CardContent>
                <CardFooter>
                    <Button variant="outline" className="w-full" onClick={handleGetSupport}>
                        {balanceTranslations.getSupport[currentLanguage]}
                    </Button>
                </CardFooter>
            </Card>
        </section>
      </main>
    </div>
    <PaymentMethodDialog
      isOpen={isPaymentDialogOpen}
      onOpenChange={setIsPaymentDialogOpen}
      amountUSD={purchaseAmount}
      onConfirm={handleConfirmPurchase}
      translations={{
        title: balanceTranslations.paymentDialogTitle[currentLanguage],
        description: balanceTranslations.paymentDialogDescription[currentLanguage],
        bankCards: balanceTranslations.bankCards[currentLanguage],
        bankTransfer: balanceTranslations.bankTransfer[currentLanguage],
        mobileWallets: balanceTranslations.mobileWallets[currentLanguage],
        crypto: balanceTranslations.crypto[currentLanguage],
        exclusiveAgents: balanceTranslations.exclusiveAgents[currentLanguage],
        payNow: balanceTranslations.payNow[currentLanguage],
        comingSoon: balanceTranslations.comingSoon[currentLanguage],
      }}
    />
     <AlertDialog open={isInfoDialogOpen} onOpenChange={setIsInfoDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>{infoDialogContent.title}</AlertDialogTitle>
            <AlertDialogDescription>
                {infoDialogContent.description}
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsInfoDialogOpen(false)}>
                {balanceTranslations.ok[currentLanguage]}
            </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    </>
  );
}

export default BalancePage;

    

    
