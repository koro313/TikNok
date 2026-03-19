
'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { BottomNavigationBar } from '@/components/layout/BottomNavigationBar';
import { UploadVideoDialog } from '@/components/video/UploadVideoDialog';
import { LiveBroadcastDialog } from '@/components/live/LiveBroadcastDialog';
import { SearchDialog } from '@/components/search/SearchDialog';
import { VideoCardWrapper } from '@/components/video/VideoCardWrapper';
import { LiveViewerDialog } from '@/components/live/LiveViewerDialog';
import { AuthOnboardingDialog } from '@/components/auth/AuthOnboardingDialog';

export default function Home() {
  const [isUploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [isLiveDialogOpen, setLiveDialogOpen] = useState(false);
  const [isSearchDialogOpen, setSearchDialogOpen] = useState(false);
  const [isLiveViewerOpen, setLiveViewerOpen] = useState(false);
  const [isAuthOnboardingOpen, setAuthOnboardingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('forYou');

  // Show onboarding ONLY for new users who haven't registered
  useEffect(() => {
    const isRegistered = localStorage.getItem('isRegistered');
    if (!isRegistered) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        setAuthOnboardingOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleUploadClick = useCallback(() => {
    setUploadDialogOpen(true);
  }, []);

  const handleLiveClick = useCallback(() => {
    setLiveViewerOpen(true);
  }, []);
  
  const handleGoLive = useCallback(() => {
    setUploadDialogOpen(false);
    setLiveDialogOpen(true);
  }, []);

  const handleSearchClick = useCallback(() => {
    setSearchDialogOpen(true);
  }, []);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);

  return (
    <div className="h-dvh w-full bg-black flex flex-col">
      <Header 
        onLiveClick={handleLiveClick} 
        onSearchClick={handleSearchClick} 
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      <main className="flex-1 w-full h-full overflow-hidden">
        <VideoCardWrapper activeTab={activeTab} />
      </main>
      <BottomNavigationBar onUploadClick={handleUploadClick} />
      
      <UploadVideoDialog
        isOpen={isUploadDialogOpen}
        onOpenChange={setUploadDialogOpen}
        onGoLiveClick={handleGoLive}
      />
      <LiveBroadcastDialog
        isOpen={isLiveDialogOpen}
        onOpenChange={setLiveDialogOpen}
      />
       <LiveViewerDialog
        isOpen={isLiveViewerOpen}
        onOpenChange={setLiveViewerOpen}
      />
      <SearchDialog
        isOpen={isSearchDialogOpen}
        onOpenChange={setSearchDialogOpen}
      />
      
      {/* Registration Onboarding for new users */}
      <AuthOnboardingDialog 
        isOpen={isAuthOnboardingOpen} 
        onOpenChange={setAuthOnboardingOpen} 
      />
    </div>
  );
}
