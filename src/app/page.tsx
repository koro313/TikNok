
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

  // Show onboarding on first load
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    if (!hasSeenOnboarding) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        setAuthOnboardingOpen(true);
        // We set this only after successful registration in a real app, 
        // but for the prototype we can show it once per session or persistent.
        localStorage.setItem('hasSeenOnboarding', 'true');
      }, 1000);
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

  return (
    <div className="h-dvh w-full bg-black flex flex-col">
      <Header onLiveClick={handleLiveClick} onSearchClick={handleSearchClick} />
      <main className="flex-1 w-full h-full overflow-hidden">
        <VideoCardWrapper />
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
      
      {/* Registration Onboarding */}
      <AuthOnboardingDialog 
        isOpen={isAuthOnboardingOpen} 
        onOpenChange={setAuthOnboardingOpen} 
      />
    </div>
  );
}
