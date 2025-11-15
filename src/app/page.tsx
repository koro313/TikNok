'use client';

import React, { useState, useCallback } from 'react';
import { Header } from '@/components/layout/Header';
import { BottomNavigationBar } from '@/components/layout/BottomNavigationBar';
import { UploadVideoDialog } from '@/components/video/UploadVideoDialog';
import { LiveBroadcastDialog } from '@/components/live/LiveBroadcastDialog';
import { SearchDialog } from '@/components/search/SearchDialog';
import { VideoCardWrapper } from '@/components/video/VideoCardWrapper';
import { LiveViewerDialog } from '@/components/live/LiveViewerDialog';

export default function Home() {
  const [isUploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [isLiveDialogOpen, setLiveDialogOpen] = useState(false);
  const [isSearchDialogOpen, setSearchDialogOpen] = useState(false);
  const [isLiveViewerOpen, setLiveViewerOpen] = useState(false);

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
    </div>
  );
}
