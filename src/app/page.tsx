'use client';

import React from 'react';
import { VideoCardWrapper } from '@/components/video/VideoCardWrapper';
import { BottomNavBar } from '@/components/bottom-nav-bar';

export default function Home() {
  return (
    <div className="h-dvh w-full bg-black flex flex-col">
      <main className="flex-1 w-full h-full overflow-hidden">
        <VideoCardWrapper />
      </main>
      <BottomNavBar />
    </div>
  );
}
