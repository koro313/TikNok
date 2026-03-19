"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, RadioTower, CameraOff, Users, Heart, SwitchCamera, ShieldCheck, ShieldAlert, CircleOff, X as XIcon, Sparkles, Hand, Timer as TimerIcon, ImageIcon, UploadCloud, Sparkle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { GuestRequestPanel } from './GuestRequestPanel';
import { mockUsers } from '@/data/mockUsers';
import { videoFiltersList, getFilterStyle, type VideoFilter } from '@/lib/videoFilters';

interface LiveBroadcastDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function LiveBroadcastDialog({ isOpen, onOpenChange }: LiveBroadcastDialogProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [currentVideoFilter, setCurrentVideoFilter] = useState<VideoFilter>('none');
  const [isNoiseCancellationEnabled, setIsNoiseCancellationEnabled] = useState<boolean>(false);
  const [isStartingStream, setIsStartingStream] = useState<boolean>(false);
  const [activeFilterCategory, setActiveFilterCategory] = useState<'Creative' | 'Beauty'>('Beauty');
  const [isGuestPanelOpen, setIsGuestPanelOpen] = useState(false);


  const [viewerCount, setViewerCount] = useState(0);
  const [likeCount, setLikeCount] = useState(0);

  const handleOpenChangeInternal = useCallback((open: boolean) => {
    onOpenChange(open);
  }, [onOpenChange]);

  const handleStartLive = useCallback(() => {
    setIsStartingStream(true);
    toast({
      title: "Going Live! (Placeholder)",
      description: `Broadcast started with ${currentVideoFilter} filter. Stay bright!`,
      duration: 5000,
    });
    setTimeout(() => {
      setIsStartingStream(false);
      handleOpenChangeInternal(false);
    }, 2000);
  }, [toast, currentVideoFilter, handleOpenChangeInternal]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let viewerInterval: NodeJS.Timeout | undefined;
    if (isOpen) {
      const getCameraPermission = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          setViewerCount(Math.floor(Math.random() * 100) + 50);
          setLikeCount(Math.floor(Math.random() * 500) + 100);

          viewerInterval = setInterval(() => {
            setViewerCount(prev => prev + Math.floor(Math.random() * 5) - 2);
            if (Math.random() > 0.7) {
              setLikeCount(prev => prev + Math.floor(Math.random() * 3));
            }
          }, 3000);

        } catch (error) {
          console.error('Error accessing camera/microphone:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings.',
          });
        }
      };
      getCameraPermission();
    }

    return () => {
      if (viewerInterval) {
        clearInterval(viewerInterval);
      }
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setHasCameraPermission(null);
      setCurrentVideoFilter('none');
      setIsNoiseCancellationEnabled(false);
      setIsStartingStream(false);
      setActiveFilterCategory('Beauty');
    };
  }, [isOpen, toast]);

  const handleFlipCamera = useCallback(() => toast({ title: "Flip Camera (Demo)" }), [toast]);
  const handleGuestRequests = useCallback(() => setIsGuestPanelOpen(true), []);
  const handleNoiseCancellationToggle = useCallback(() => setIsNoiseCancellationEnabled(p => !p), []);
  
  const handleFilterClick = useCallback((filter: VideoFilter, label: string) => {
    setCurrentVideoFilter(filter);
    if (filter !== 'none') {
      toast({
        title: `${label} applied`,
        description: "Appearance optimized for LIVE.",
        duration: 1500
      })
    }
  }, [toast]);
  
  const filteredFilters = videoFiltersList.filter(f => f.category === activeFilterCategory);

  const mockGuestRequests = [mockUsers.user2, mockUsers.user3, mockUsers.user4];

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChangeInternal}>
        <DialogContent className="p-0 m-0 w-full h-full max-w-full max-h-full sm:h-[calc(100vh-4rem)] sm:max-h-[700px] sm:w-auto sm:max-w-md sm:aspect-[9/16] sm:rounded-xl bg-black text-white overflow-hidden shadow-2xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Start Live Broadcast</DialogTitle>
            <DialogDescription>
              Configure your live stream settings, apply beauty filters, and start broadcasting.
            </DialogDescription>
          </DialogHeader>
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              style={getFilterStyle(currentVideoFilter)}
              autoPlay
              muted
              playsInline
            />
            
             <button
              onClick={() => handleOpenChangeInternal(false)}
              className="absolute right-3 top-3 z-30 rounded-full p-2 bg-black/40 hover:bg-black/60 backdrop-blur-sm transition-colors"
              aria-label="Close dialog"
            >
              <XIcon className="h-5 w-5 text-white" />
            </button>

            {hasCameraPermission === null && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-20">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-white">Requesting camera access...</p>
              </div>
            )}
            {hasCameraPermission === false && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-destructive/90 p-4 z-20 text-destructive-foreground">
                <CameraOff className="h-16 w-16 mb-4" />
                <h3 className="text-xl font-semibold">Camera Access Denied</h3>
                <p className="text-center text-sm mt-1">
                  Please allow camera access to start a live broadcast.
                </p>
              </div>
            )}

            <div className="absolute top-3 left-3 z-20 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <h2 className="text-md font-semibold text-white drop-shadow-md">Go Live</h2>
            </div>

            {hasCameraPermission && (
              <div className="absolute top-3 right-14 z-20 flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full text-xs">
                  <Users size={12} className="text-gray-300" /> <span className="font-medium">{Math.max(0, viewerCount)}</span>
                </div>
                <div className="flex items-center space-x-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full text-xs">
                  <Heart size={12} fill="currentColor" className="text-red-500" /> <span className="font-medium">{Math.max(0, likeCount)}</span>
                </div>
              </div>
            )}

            {hasCameraPermission && (
              <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex flex-col space-y-4">
                <Button variant="ghost" size="icon" className="text-white bg-black/40 backdrop-blur-sm rounded-full h-10 w-10 sm:h-11 sm:w-11 hover:bg-black/60 focus-visible:ring-1 focus-visible:ring-white" onClick={handleFlipCamera}>
                  <SwitchCamera size={22} />
                </Button>
                <Button variant="ghost" size="icon" className="text-white bg-black/40 backdrop-blur-sm rounded-full h-10 w-10 sm:h-11 sm:w-11 hover:bg-black/60 focus-visible:ring-1 focus-visible:ring-white" onClick={handleNoiseCancellationToggle}>
                  {isNoiseCancellationEnabled ? <ShieldCheck size={22} /> : <ShieldAlert size={22} />}
                </Button>
                <Button variant="ghost" size="icon" className="relative text-white bg-black/40 backdrop-blur-sm rounded-full h-10 w-10 sm:h-11 sm:w-11 hover:bg-black/60 focus-visible:ring-1 focus-visible:ring-white" onClick={handleGuestRequests}>
                  <Hand size={22} />
                   {mockGuestRequests.length > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                          {mockGuestRequests.length}
                      </span>
                   )}
                </Button>
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 z-20 p-3 sm:p-4 space-y-3 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
              {hasCameraPermission && (
                <>
                  <div className="flex justify-center items-center gap-4 mb-2">
                      <Button 
                          variant={activeFilterCategory === 'Beauty' ? 'secondary' : 'ghost'} 
                          size="sm" 
                          className={cn("rounded-full text-xs h-7 px-4 border border-white/20 transition-all", activeFilterCategory === 'Beauty' ? "bg-primary text-white" : "bg-black/40 text-white/70")}
                          onClick={() => setActiveFilterCategory('Beauty')}
                      >
                          <Sparkle className="mr-1.5 h-3 w-3" /> Beauty
                      </Button>
                      <Button 
                          variant={activeFilterCategory === 'Creative' ? 'secondary' : 'ghost'} 
                          size="sm"
                          className={cn("rounded-full text-xs h-7 px-4 border border-white/20 transition-all", activeFilterCategory === 'Creative' ? "bg-accent text-accent-foreground" : "bg-black/40 text-white/70")}
                          onClick={() => setActiveFilterCategory('Creative')}
                      >
                          Creative
                      </Button>
                  </div>
                  <ScrollArea className="w-full whitespace-nowrap -mx-1 px-1">
                    <div className="flex space-x-3 pb-3">
                      {filteredFilters.map((f) => (
                        <div key={f.value} className="flex flex-col items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => handleFilterClick(f.value, f.label)}
                            className={cn(
                              "w-14 h-14 rounded-full flex items-center justify-center text-xs text-white focus:outline-none transition-all duration-200 overflow-hidden",
                              "bg-black/20 backdrop-blur-sm hover:bg-black/40 border-2 shadow-md",
                              currentVideoFilter === f.value ? "border-primary scale-110" : "border-white/20"
                            )}
                            title={f.label}
                          >
                            <div className="relative w-full h-full">
                                <Image src={f.imageUrl} alt={f.label} fill className="object-cover" style={getFilterStyle(f.value)} />
                                {currentVideoFilter === f.value && (
                                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                        <Sparkles className="h-5 w-5 text-white animate-pulse" />
                                    </div>
                                )}
                            </div>
                          </button>
                           <span className={cn(
                             "text-[10px] font-bold transition-colors",
                             currentVideoFilter === f.value ? "text-primary" : "text-white/80"
                            )}>{f.label}</span>
                        </div>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" className="h-1 [&>div]:bg-white/30"/>
                  </ScrollArea>
                </>
              )}

              <div className="flex gap-3 pt-1">
                <Button variant="outline" className="flex-1 bg-black/50 backdrop-blur-sm border-white/40 text-white hover:bg-white/20 hover:text-white h-11 sm:h-12 text-sm sm:text-base" onClick={() => handleOpenChangeInternal(false)} disabled={isStartingStream}>
                  Cancel
                </Button>
                <Button
                  onClick={handleStartLive}
                  disabled={!hasCameraPermission || isStartingStream}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white h-11 sm:h-12 text-sm sm:text-base font-bold shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                >
                  {isStartingStream ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RadioTower className="mr-2 h-4 w-4" />}
                  Go Live
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <GuestRequestPanel 
        isOpen={isGuestPanelOpen}
        onOpenChange={setIsGuestPanelOpen}
        requests={mockGuestRequests}
      />
    </>
  );
}
