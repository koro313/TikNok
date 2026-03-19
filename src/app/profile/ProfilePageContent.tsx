
"use client";

import React, { useState, useMemo, useRef, ChangeEvent, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockUsers } from '@/data/mockUsers';
import { mockVideos } from '@/data/mockVideos';
import type { User, Video } from '@/lib/types';
import { ArrowLeft, Settings, Grid3X3, Video as VideoIconLucide, ThumbsUp, Eye, MessageSquare, Camera, Wallet, LayoutDashboard, QrCode, Music2, UserCog, Shield, Lock, SlidersHorizontal, Share2, Bell, RadioTower, Activity, ListFilter, Users, BadgeDollarSign, PlayCircle, MonitorSmartphone, Languages, Clock, Users2, Accessibility as AccessibilityIcon, Trash2, WifiOff, Image as ImageIcon, AlertTriangle, HelpCircle, FileText, LogOut, UsersRound, Link as LinkIcon, ExternalLink, UserPlus } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { ProfileVideoItem } from '@/components/profile/ProfileVideoItem';
import { cn, formatCount } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { VerifiedBadgeIcon } from '@/components/ui/VerifiedBadgeIcon';
import { QrCodeDialog } from '@/components/profile/QrCodeDialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useUserActions } from '@/context/UserActionsContext';

const currentLanguage: 'ar' | 'en' = 'ar';

const profileTranslations = {
  pageTitle: { en: "Profile", ar: "ملفي الشخصي" },
  appSettings: { en: "App Settings", ar: "إعدادات التطبيق" },
  appSettingsPlaceholder: { en: "App settings will be here.", ar: "إعدادات التطبيق ستكون هنا." },
  userNotFound: { en: "User not found.", ar: "المستخدم غير موجود." },
  goToHome: { en: "Go to Home", ar: "الذهاب إلى الرئيسية" },
  backToHome: { en: "Back to Home", ar: "العودة إلى الرئيسية" },
  following: { en: "Following", ar: "يُتابِع" },
  followers: { en: "Followers", ar: "متابعون" },
  likes: { en: "Likes", ar: "إعجابات" },
  follow: { en: "Follow", ar: "متابعة" },
  unfollow: { en: "Unfollow", ar: "إلغاء المتابعة" },
  nowFollowingToastTitle: { en: "Now Following", ar: "تتابع الآن" },
  nowFollowingToastDesc: { en: "You are now following {userName}.", ar: "أنت تتابع الآن {userName}." },
  unfollowedToastTitle: { en: "Unfollowed", ar: "تم إلغاء المتابعة" },
  unfollowedToastDesc: { en: "You have unfollowed {userName}.", ar: "لقد ألغيت متابعة {userName}." },
  messages: { en: "Messages", ar: "الرسائل" },
  messagesToastTitle: { en: "Messages (Placeholder)", ar: "الرسائل (عنصر نائب)" },
  messagesToastDesc: { en: "This will open your private messages/inbox.", ar: "سيؤدي هذا إلى فتح رسائلك الخاصة/صندوق الوارد." },
  followToMessageTitle: { en: "Follow to Message", ar: "تابع للمراسلة" },
  followToMessageDesc: { en: "You need to follow {userName} to send them a message.", ar: "يجب عليك متابعة {userName} لإرسال رسالة لهم." },
  uploaded: { en: "Uploaded", ar: "المحملة" },
  liked: { en: "Liked", ar: "أعجبني" },
  watched: { en: "Watched", ar: "المشاهدة" },
  noVideosUploaded: { en: "No videos uploaded yet.", ar: "لم يتم تحميل أي فيديوهات بعد." },
  startSharing: { en: "Start sharing your amazing content!", ar: "ابدأ بمشاركة محتواك الرائع!" },
  noLikedVideos: { en: "No liked videos yet.", ar: "لم يعجب بأي فيديوهات بعد." },
  startLiking: { en: "Videos you like will appear here.", ar: "الفيديوهات التي تعجبك ستظهر هنا." },
  noWatchedVideos: { en: "No watched videos yet.", ar: "لم تشاهد أي فيديوهات بعد." },
  startWatching: { en: "Videos you've watched will appear here.", ar: "الفيديوهات التي شاهدتها ستظهر هنا." },
  changeAvatar: { en: "Change Profile Picture", ar: "تغيير الصورة الشخصية" },
  avatarUpdatedSuccessTitle: { en: "Avatar Updated", ar: "تم تحديث الصورة الشخصية" },
  avatarUpdatedSuccessDesc: { en: "Your profile picture has been updated locally.", ar: "تم تحديث صورتك الشخصية (محليًا)." },
  avatarUpdateErrorTitle: { en: "Avatar Update Failed", ar: "فشل تحديث الصورة" },
  avatarUpdateErrorDesc: { en: "Invalid file type or size. Please select an image.", ar: "نوع أو حجم الملف غير صالح. الرجاء اختيار صورة." },
  toolsAndSettingsSectionTitle: { en: "Tools & Settings", ar: "أدوات وإعدادات" },
  profileSettings: { en: "Profile Settings & Privacy", ar: "إعدادات الملف الشخصي والخصوصية" },
  balance: { en: "Balance", ar: "الرصيد" },
  creatorTools: { en: "Creator Tools", ar: "أدوات المبدعين" },
  myQrCode: { en: "My QR Code", ar: "رمز QR الخاص بي" },
  myMusic: { en: "Music Library", ar: "مكتبة الموسيقى" },
  comingSoonDescription: { en: "This feature is under development.", ar: "هذه الميزة قيد التطوير." },
  accountSettings: { en: "Account", ar: "الحساب" },
  privacySettings: { en: "Privacy", ar: "الخصوصيه" },
  securitySettings: { en: "Security", ar: "الامان" },
  permissionsSettings: { en: "Permissions", ar: "الاذونات" },
  shareProfileSettings: { en: "Share Profile", ar: "مشاركة الملف الشخصي" },
  notificationsSettings: { en: "Notifications", ar: "الاشعارات" },
  liveSettings: { en: "LIVE Settings", ar: "LIVE" },
  activityCenter: { en: "Activity Center", ar: "مركز الأنشطه" },
  contentPreferences: { en: "Content Preferences", ar: "تفصيلات المحتوى" },
  audienceControls: { en: "Audience Controls", ar: "عنصر التحكم في الجمهور" },
  adsSettings: { en: "Ads Settings", ar: "الإعلانات" },
  playbackSettings: { en: "Playback", ar: "تشغيل" },
  displaySettings: { en: "Display", ar: "العرض" },
  languageSettings: { en: "Language", ar: "اللغه" },
  screenTimeSettings: { en: "Screen Time", ar: "مدة الاستخدام" },
  familyPairing: { en: "Family Pairing", ar: "رابط الحسابات العائلية" },
  accessibilitySettings: { en: "Accessibility", ar: "صلاحية الوصول" },
  freeUpSpace: { en: "Free up Space", ar: "تحرير المساحة" },
  dataSaver: { en: "Data Saver", ar: "توفير البيانات" },
  wallpaperSettings: { en: "Wallpaper/Theme", ar: "الخلفية" },
  reportProblem: { en: "Report a Problem", ar: "البلاغات عن مشكلة" },
  supportHelp: { en: "Support", ar: "الدعم" },
  privacyPolicy: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  switchAccount: { en: "Switch Account", ar: "تبديل الحساب" },
  logoutAccount: { en: "Logout", ar: "تسجيل الخروج" },
  linkedAccounts: { en: "Linked Accounts", ar: "الحسابات المرتبطة" },
  linkWithGoogle: { en: "Link with Google", ar: "ربط بحساب جوجل" },
  linkWithFacebook: { en: "Link with Facebook", ar: "ربط بحساب فيسبوك" },
  linkWithYouTube: { en: "Link with YouTube", ar: "ربط بحساب يوتيوب" },
  linkWithInstagram: { en: "Link with Instagram", ar: "ربط بحساب إنستغرام" },
  accountLinkingPlaceholder: { en: "Account linking feature is coming soon.", ar: "ميزة ربط الحسابات ستتوفر قريبًا."},
  editProfile: { en: 'Edit Profile', ar: 'تعديل الملف الشخصي' },
};


export function ProfilePageContent({ username }: { username: string }) {
  const { toast } = useToast();
  const { isFollowing, toggleFollow } = useUserActions();
  
  const user: User | undefined = useMemo(() => {
    if (username === 'me') {
      return mockUsers.user1;
    }
    return Object.values(mockUsers).find(u => u.username === username);
  }, [username]);

  const isCurrentUser = user?.id === mockUsers.user1.id;
  const isFollowingUser = user ? isFollowing(user.id) : false;

  const userVideos: Video[] = useMemo(() => user ? mockVideos.filter(video => video.user.id === user.id) : [], [user]);
  
  const [displayedAvatarUrl, setDisplayedAvatarUrl] = useState<string | undefined>(user?.avatarUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [watchedVideos, setWatchedVideos] = useState<Video[]>([]);
  const [isQrCodeOpen, setIsQrCodeOpen] = useState(false);

  const likedVideos: Video[] = useMemo(() => {
    if (user && user.id === 'user1') {
      return mockVideos.filter(video => ['2', '3'].includes(video.id));
    }
    return [];
  }, [user]);

  useEffect(() => {
    if(user) {
      setDisplayedAvatarUrl(user.avatarUrl);
    }
  }, [user]);

  // Populate watched videos on client mount to avoid hydration issues.
  useEffect(() => {
    const watched = mockVideos.filter(v => parseInt(v.id) % 2 === 0);
    setWatchedVideos(watched);
  }, []);
  const handleAvatarChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setDisplayedAvatarUrl(reader.result as string);
          toast({
            title: profileTranslations.avatarUpdatedSuccessTitle[currentLanguage],
            description: profileTranslations.avatarUpdatedSuccessDesc[currentLanguage],
            duration: 3000,
          });
        };
        reader.readAsDataURL(file);
      } else {
        toast({
          variant: "destructive",
          title: profileTranslations.avatarUpdateErrorTitle[currentLanguage],
          description: profileTranslations.avatarUpdateErrorDesc[currentLanguage],
          duration: 3000,
        });
      }
    }
  }, [toast]);

  const triggerFileInput = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handlePlaceholderFeatureClick = useCallback((featureToastTitleKey: keyof typeof profileTranslations, descriptionKey: keyof typeof profileTranslations = 'comingSoonDescription') => {
    setTimeout(() => {
      toast({
        title: profileTranslations[featureToastTitleKey][currentLanguage],
        description: profileTranslations[descriptionKey][currentLanguage],
        duration: 2000,
      });
    }, 0);
  }, [toast]);
  
  const handleSettingsItemClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const featureKey = target.dataset.featureKey as keyof typeof profileTranslations;
    const descriptionKey = (target.dataset.descriptionKey as keyof typeof profileTranslations) || 'comingSoonDescription';
    const isLink = target.dataset.isLink === 'true';

    if (isLink) return;

    if (featureKey) {
      handlePlaceholderFeatureClick(featureKey, descriptionKey);
    }
  }, [handlePlaceholderFeatureClick]);

  const isVideoWatched = useCallback((videoId: string) => watchedVideos.some(v => v.id === videoId), [watchedVideos]);

  const handleFollowToggle = useCallback(() => {
    if (!user) return;
    toggleFollow(user.id);
    toast({
        title: !isFollowingUser ? profileTranslations.nowFollowingToastTitle[currentLanguage] : profileTranslations.unfollowedToastTitle[currentLanguage],
        description: (!isFollowingUser ? profileTranslations.nowFollowingToastDesc[currentLanguage] : profileTranslations.unfollowedToastDesc[currentLanguage]).replace('{userName}', user.name),
        duration: 3000,
    });
  }, [user, isFollowingUser, toggleFollow, toast]);

  const handleMessage = useCallback(() => {
    handlePlaceholderFeatureClick('messages', 'messagesToastDesc');
  }, [handlePlaceholderFeatureClick]);


  if (!user) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-background text-foreground p-4 text-center" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <p>{profileTranslations.userNotFound[currentLanguage]}</p>
        <Link href="/" className="text-primary hover:underline mt-4">
          {profileTranslations.goToHome[currentLanguage]}
        </Link>
      </div>
    );
  }
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={profileTranslations.backToHome[currentLanguage]}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            {isCurrentUser && (
                <>
                    <Button variant="ghost" size="icon" onClick={() => setIsQrCodeOpen(true)}>
                        <QrCode className="h-5 w-5" />
                        <span className="sr-only">{profileTranslations.myQrCode[currentLanguage]}</span>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                            <Settings className="h-5 w-5" />
                            <span className="sr-only">{profileTranslations.appSettings[currentLanguage]}</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-64">
                            <ScrollArea className="h-[70vh] w-full">
                            <div className="p-1">
                                <DropdownMenuItem data-feature-key="appSettings" data-description-key="appSettingsPlaceholder" onClick={handleSettingsItemClick}>
                                {profileTranslations.appSettings[currentLanguage]}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuLabel>{profileTranslations.toolsAndSettingsSectionTitle[currentLanguage]}</DropdownMenuLabel>
                                
                                <DropdownMenuSub>
                                <DropdownMenuSubTrigger>
                                    <Settings className="mr-2 h-4 w-4" />
                                    <span>{profileTranslations.profileSettings[currentLanguage]}</span>
                                </DropdownMenuSubTrigger>
                                <DropdownMenuPortal>
                                    <DropdownMenuSubContent className="w-60">
                                    <ScrollArea className="h-[60vh] w-full">
                                        <div className="p-1">
                                        <DropdownMenuItem data-feature-key="accountSettings" onClick={handleSettingsItemClick}>
                                            <UserCog className="mr-2 h-4 w-4" /> {profileTranslations.accountSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuSub>
                                            <DropdownMenuSubTrigger>
                                                <LinkIcon className="mr-2 h-4 w-4" /> {profileTranslations.linkedAccounts[currentLanguage]}
                                            </DropdownMenuSubTrigger>
                                            <DropdownMenuPortal>
                                                <DropdownMenuSubContent>
                                                    <DropdownMenuItem data-feature-key="linkWithGoogle" data-description-key="accountLinkingPlaceholder" onClick={handleSettingsItemClick}>
                                                        <ExternalLink className="mr-2 h-4 w-4 text-primary" /> {profileTranslations.linkWithGoogle[currentLanguage]}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem data-feature-key="linkWithFacebook" data-description-key="accountLinkingPlaceholder" onClick={handleSettingsItemClick}>
                                                        <ExternalLink className="mr-2 h-4 w-4 text-primary" /> {profileTranslations.linkWithFacebook[currentLanguage]}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem data-feature-key="linkWithYouTube" data-description-key="accountLinkingPlaceholder" onClick={handleSettingsItemClick}>
                                                        <ExternalLink className="mr-2 h-4 w-4 text-primary" /> {profileTranslations.linkWithYouTube[currentLanguage]}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem data-feature-key="linkWithInstagram" data-description-key="accountLinkingPlaceholder" onClick={handleSettingsItemClick}>
                                                        <ExternalLink className="mr-2 h-4 w-4 text-primary" /> {profileTranslations.linkWithInstagram[currentLanguage]}
                                                    </DropdownMenuItem>
                                                </DropdownMenuSubContent>
                                            </DropdownMenuPortal>
                                        </DropdownMenuSub>

                                        <DropdownMenuItem data-feature-key="privacySettings" onClick={handleSettingsItemClick}>
                                            <Shield className="mr-2 h-4 w-4" /> {profileTranslations.privacySettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="securitySettings" onClick={handleSettingsItemClick}>
                                            <Lock className="mr-2 h-4 w-4" /> {profileTranslations.securitySettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="permissionsSettings" onClick={handleSettingsItemClick}>
                                            <SlidersHorizontal className="mr-2 h-4 w-4" /> {profileTranslations.permissionsSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="shareProfileSettings" onClick={handleSettingsItemClick}>
                                            <Share2 className="mr-2 h-4 w-4" /> {profileTranslations.shareProfileSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="notificationsSettings" onClick={handleSettingsItemClick}>
                                            <Bell className="mr-2 h-4 w-4" /> {profileTranslations.notificationsSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="liveSettings" onClick={handleSettingsItemClick}>
                                            <RadioTower className="mr-2 h-4 w-4" /> {profileTranslations.liveSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="activityCenter" onClick={handleSettingsItemClick}>
                                            <Activity className="mr-2 h-4 w-4" /> {profileTranslations.activityCenter[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="contentPreferences" onClick={handleSettingsItemClick}>
                                            <ListFilter className="mr-2 h-4 w-4" /> {profileTranslations.contentPreferences[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="audienceControls" onClick={handleSettingsItemClick}>
                                            <Users className="mr-2 h-4 w-4" /> {profileTranslations.audienceControls[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="adsSettings" onClick={handleSettingsItemClick}>
                                            <BadgeDollarSign className="mr-2 h-4 w-4" /> {profileTranslations.adsSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="playbackSettings" onClick={handleSettingsItemClick}>
                                            <PlayCircle className="mr-2 h-4 w-4" /> {profileTranslations.playbackSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="displaySettings" onClick={handleSettingsItemClick}>
                                            <MonitorSmartphone className="mr-2 h-4 w-4" /> {profileTranslations.displaySettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="languageSettings" onClick={handleSettingsItemClick}>
                                            <Languages className="mr-2 h-4 w-4" /> {profileTranslations.languageSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="screenTimeSettings" onClick={handleSettingsItemClick}>
                                            <Clock className="mr-2 h-4 w-4" /> {profileTranslations.screenTimeSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="familyPairing" onClick={handleSettingsItemClick}>
                                            <Users2 className="mr-2 h-4 w-4" /> {profileTranslations.familyPairing[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="accessibilitySettings" onClick={handleSettingsItemClick}>
                                            <AccessibilityIcon className="mr-2 h-4 w-4" /> {profileTranslations.accessibilitySettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="freeUpSpace" onClick={handleSettingsItemClick}>
                                            <Trash2 className="mr-2 h-4 w-4" /> {profileTranslations.freeUpSpace[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="dataSaver" onClick={handleSettingsItemClick}>
                                            <WifiOff className="mr-2 h-4 w-4" /> {profileTranslations.dataSaver[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="wallpaperSettings" onClick={handleSettingsItemClick}>
                                            <ImageIcon className="mr-2 h-4 w-4" /> {profileTranslations.wallpaperSettings[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem data-feature-key="reportProblem" onClick={handleSettingsItemClick}>
                                            <AlertTriangle className="mr-2 h-4 w-4" /> {profileTranslations.reportProblem[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="supportHelp" onClick={handleSettingsItemClick}>
                                            <HelpCircle className="mr-2 h-4 w-4" /> {profileTranslations.supportHelp[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild data-is-link="true" onClick={handleSettingsItemClick}>
                                            <Link href="/privacy-policy">
                                            <FileText className="mr-2 h-4 w-4" /> {profileTranslations.privacyPolicy[currentLanguage]}
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem data-feature-key="switchAccount" onClick={handleSettingsItemClick}>
                                            <UsersRound className="mr-2 h-4 w-4" /> {profileTranslations.switchAccount[currentLanguage]}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem data-feature-key="logoutAccount" onClick={handleSettingsItemClick} className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                                            <LogOut className="mr-2 h-4 w-4" /> {profileTranslations.logoutAccount[currentLanguage]}
                                        </DropdownMenuItem>
                                        </div>
                                    </ScrollArea>
                                    </DropdownMenuSubContent>
                                </DropdownMenuPortal>
                                </DropdownMenuSub>

                                <DropdownMenuItem asChild data-is-link="true">
                                <Link href="/balance">
                                    <Wallet className="mr-2 h-4 w-4" />
                                    <span>{profileTranslations.balance[currentLanguage]}</span>
                                </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem data-feature-key="creatorTools" onClick={handleSettingsItemClick}>
                                <LayoutDashboard className="mr-2 h-4 w-4" />
                                <span>{profileTranslations.creatorTools[currentLanguage]}</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild data-is-link="true">
                                <Link href="/music">
                                    <Music2 className="mr-2 h-4 w-4" />
                                    <span>{profileTranslations.myMusic[currentLanguage]}</span>
                                </Link>
                                </DropdownMenuItem>
                            </div>
                            </ScrollArea>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-3 mb-8">
          <div className="relative group">
            <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-primary shadow-lg">
              <AvatarImage src={displayedAvatarUrl} alt={user.name} data-ai-hint="profile avatar large" />
              <AvatarFallback className="text-4xl">{user.name.substring(0, 1)}</AvatarFallback>
            </Avatar>
            {isCurrentUser && (
                <>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleAvatarChange}
                        accept="image/*"
                        style={{ display: 'none' }}
                        aria-label={profileTranslations.changeAvatar[currentLanguage]}
                    />
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-background/80 hover:bg-background border border-primary text-primary group-hover:opacity-100 md:opacity-0 transition-opacity duration-200"
                        onClick={triggerFileInput}
                        title={profileTranslations.changeAvatar[currentLanguage]}
                    >
                        <Camera className="h-4 w-4" />
                        <span className="sr-only">{profileTranslations.changeAvatar[currentLanguage]}</span>
                    </Button>
                </>
            )}
          </div>
          
          <div className="flex items-center justify-center">
            <h1 className="text-3xl font-headline text-primary">{user.name}</h1>
          </div>
          <p className="text-lg text-muted-foreground -mt-2">@{user.username}</p>
          
          <div className="flex justify-center gap-6 text-sm text-muted-foreground pt-1">
            <div className="text-center">
              <p className="font-semibold text-foreground">{formatCount(user.following)}</p>
              <p>{profileTranslations.following[currentLanguage]}</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">{formatCount(user.followers)}</p>
              <p>{profileTranslations.followers[currentLanguage]}</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">{formatCount(user.totalLikes)}</p>
              <p>{profileTranslations.likes[currentLanguage]}</p>
            </div>
          </div>
           {isCurrentUser ? (
                <Button variant="outline">{profileTranslations.editProfile[currentLanguage]}</Button>
            ) : (
                <div className="flex gap-2">
                    <Button onClick={handleFollowToggle} className={cn(isFollowingUser ? "bg-muted text-muted-foreground hover:bg-muted/80" : "bg-primary text-primary-foreground hover:bg-primary/90")}>
                        <UserPlus className="mr-2 h-4 w-4"/>
                        {isFollowingUser ? profileTranslations.unfollow[currentLanguage] : profileTranslations.follow[currentLanguage]}
                    </Button>
                    <Button variant="outline" onClick={handleMessage}><MessageSquare className="mr-2 h-4 w-4"/>{profileTranslations.messages[currentLanguage]}</Button>
                </div>
            )}
          {user.bio && (
            <div className="text-sm text-muted-foreground max-w-md bg-card p-3 rounded-md shadow">
              {user.bio}
            </div>
          )}
        </div>

        <Tabs defaultValue="uploaded" className="w-full mt-8">
          <TabsList className="grid w-full grid-cols-3 sm:max-w-md mx-auto">
            <TabsTrigger value="uploaded" className="gap-1.5">
              <Grid3X3 className="h-4 w-4" /> {profileTranslations.uploaded[currentLanguage]}
            </TabsTrigger>
            <TabsTrigger value="liked" className="gap-1.5">
              <ThumbsUp className="h-4 w-4" /> {profileTranslations.liked[currentLanguage]}
            </TabsTrigger>
            <TabsTrigger value="watched" className="gap-1.5">
              <Eye className="h-4 w-4" /> {profileTranslations.watched[currentLanguage]}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="uploaded">
            {userVideos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 mt-6">
                {userVideos.map(video => (
                  <ProfileVideoItem key={video.id} video={video} isInitiallyWatched={isVideoWatched(video.id)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                <VideoIconLucide className="mx-auto h-12 w-12 mb-4 text-primary" />
                <p className="text-lg font-semibold">{profileTranslations.noVideosUploaded[currentLanguage]}</p>
                <p>{profileTranslations.startSharing[currentLanguage]}</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="liked">
            {likedVideos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 mt-6">
                {likedVideos.map(video => (
                  <ProfileVideoItem key={video.id} video={video} isInitiallyWatched={isVideoWatched(video.id)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground mt-6">
                <ThumbsUp className="mx-auto h-12 w-12 mb-4 text-primary" />
                <p className="text-lg font-semibold">{profileTranslations.noLikedVideos[currentLanguage]}</p>
                <p>{profileTranslations.startLiking[currentLanguage]}</p>
              </div>
            )}
          </TabsContent>

           <TabsContent value="watched">
             {watchedVideos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 mt-6">
                {watchedVideos.map(video => (
                  <ProfileVideoItem key={video.id} video={video} isInitiallyWatched={true} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground mt-6">
                 <Eye className="mx-auto h-12 w-12 mb-4 text-primary" />
                 <p className="text-lg font-semibold">{profileTranslations.noWatchedVideos[currentLanguage]}</p>
                 <p>{profileTranslations.startWatching[currentLanguage]}</p>
             </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
      {isCurrentUser && (
        <QrCodeDialog
          isOpen={isQrCodeOpen}
          onOpenChange={setIsQrCodeOpen}
          user={user}
          currentLanguage={currentLanguage}
        />
      )}
    </div>
  );
}
