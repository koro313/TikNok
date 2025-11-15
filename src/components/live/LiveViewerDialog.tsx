"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { mockLiveStreams } from '@/data/mockLiveStreams';
import { LiveStreamPlayer } from '@/components/live/LiveStreamPlayer';
import { RadioTower } from 'lucide-react';

interface LiveViewerDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const currentLanguage: 'ar' | 'en' = 'ar';

export function LiveViewerDialog({ isOpen, onOpenChange }: LiveViewerDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 m-0 w-screen h-screen max-w-none rounded-none top-0 left-0 translate-x-0 translate-y-0 bg-black text-white overflow-hidden shadow-none border-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Live Stream Viewer</DialogTitle>
        </DialogHeader>
        <div className="h-full w-full bg-black">
          <main className="flex-1 w-full h-full overflow-hidden">
            <div className="h-full snap-y snap-mandatory overflow-y-scroll scrollbar-hide">
              {mockLiveStreams.length > 0 ? (
                mockLiveStreams.map((stream) => (
                  <LiveStreamPlayer key={stream.id} stream={stream} currentLanguage={currentLanguage} onClose={() => onOpenChange(false)} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-4 snap-center bg-background text-foreground">
                    <RadioTower className="mx-auto h-16 w-16 mb-6 text-primary" />
                    <h2 className="text-2xl font-headline text-primary mb-4">No one is live right now</h2>
                    <p className="text-muted-foreground mb-6">Check back later to watch live streams from creators.</p>
                    <button onClick={() => onOpenChange(false)} className="text-primary hover:underline">Back to Home</button>
                </div>
              )}
            </div>
          </main>
        </div>
      </DialogContent>
    </Dialog>
  );
}
