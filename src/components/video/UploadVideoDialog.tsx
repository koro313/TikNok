"use client";

import React, { useState, useEffect, useRef, ChangeEvent, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, X, Music2, SwitchCamera, SlidersHorizontal, Wand2, Sparkles, Timer as TimerIcon, ImageIcon, UploadCloud, CircleOff } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import type { VideoFilter } from '@/lib/types';

interface UploadVideoDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onGoLiveClick: () => void;
}

const videoFiltersList: { label: string; value: VideoFilter, category: 'Creative' | 'Beauty' }[] = [
  { label: 'Normal', value: 'none', category: 'Creative' },
  { label: 'Skin Smooth', value: 'contrast-saturate', category: 'Beauty' },
  { label: 'Radiant Glow', value: 'brightness-saturate', category: 'Beauty' },
  { label: 'Makeup', value: 'hue-saturate', category: 'Beauty' },
  { label: 'Grayscale', value: 'grayscale', category: 'Creative' },
  { label: 'Sepia', value: 'sepia', category: 'Creative' },
  { label: 'Invert', value: 'invert', category: 'Creative' },
  { label: 'Bright', value: 'brightness', category: 'Creative' },
  { label: 'Contrast', value: 'contrast', category: 'Creative' },
  { label: 'Saturate', value: 'saturate', category: 'Creative' },
  { label: 'Blur', value: 'blur', category: 'Creative' },
  { label: 'Hue', value: 'hue-rotate', category: 'Creative' },
];

const getFilterStyle = (f: VideoFilter): React.CSSProperties => {
    switch (f) {
      case 'none': return { filter: 'none' };
      case 'grayscale': case 'sepia': case 'invert': case 'saturate': case 'contrast':
        return { filter: `${f}(100%)` };
      case 'brightness': return { filter: `${f}(150%)` };
      case 'blur': return { filter: `${f}(3px)` };
      case 'hue-rotate': return { filter: `${f}(90deg)` };
      case 'contrast-saturate': return { filter: 'contrast(110%) saturate(110%)' };
      case 'brightness-saturate': return { filter: 'brightness(110%) saturate(120%)' };
      case 'hue-saturate': return { filter: 'hue-rotate(-5deg) saturate(115%)' };
      default: return { filter: 'none' };
    }
};

const TIKTOK_UI_MODES = [
  { id: '10m_mode', label: '١٠ د' },
  { id: '60s_mode', label: '٦٠ ث' },
  { id: '15s_mode', label: '١٥ ث' },
  { id: 'photo_mode', label: 'صورة' },
  { id: 'text_mode', label: 'نص' },
];

const RIGHT_TOOLBAR_ITEMS = [
  { id: 'flip', icon: SwitchCamera, label: 'Flip Camera / تبديل الكاميرا' },
  { id: 'speed', icon: SlidersHorizontal, label: 'Speed / السرعة' },
  { id: 'beauty', icon: Sparkles, label: 'Beauty / تجميل' },
  { id: 'effects_wand', icon: Wand2, label: 'Effects / المؤثرات' },
  { id: 'timer', icon: TimerIcon, label: 'Timer / مؤقت' },
];

export function UploadVideoDialog({ isOpen, onOpenChange, onGoLiveClick }: UploadVideoDialogProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [activeMode, setActiveMode] = useState<string>('photo_mode');
  const [activeBottomTab, setActiveBottomTab] = useState<string>('post');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentVideoFilter, setCurrentVideoFilter] = useState<VideoFilter>('none');
  const [activeFilterCategory, setActiveFilterCategory] = useState<'Creative' | 'Beauty'>('Beauty');


  const handleOpenChangeInternal = useCallback((open: boolean) => {
    onOpenChange(open);
  }, [onOpenChange]);

  const handlePlaceholderClick = useCallback((featureName: string) => {
    toast({
      title: `${featureName} (Placeholder)`,
      description: `This feature (${featureName}) is for demonstration.`,
      duration: 2000,
    });
  }, [toast]);

  const toggleRecord = useCallback(() => {
    setIsRecording(prev => !prev);
    handlePlaceholderClick(isRecording ? 'Stop Recording' : 'Start Recording');
  }, [isRecording, handlePlaceholderClick]);

  const handleFileSelectForUpload = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      toast({
        title: "File Selected (Placeholder)",
        description: `${file.name} selected. Upload process would start here.`,
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [toast]);

  const handleLiveClick = useCallback(() => {
    onGoLiveClick();
  }, [onGoLiveClick]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isOpen) {
      const getCameraPermission = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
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
  
    // Cleanup function
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if(videoRef.current) {
        videoRef.current.srcObject = null;
      }
      // Reset state on close
      setHasCameraPermission(null);
      setIsRecording(false);
      setActiveMode('photo_mode');
      setCurrentVideoFilter('none');
    };
  }, [isOpen, toast]);
  
  const handleModeClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const id = event.currentTarget.dataset.id;
    const label = event.currentTarget.dataset.label;
    if (id && label) {
      setActiveMode(id);
      handlePlaceholderClick(`Mode: ${label}`);
    }
  }, [handlePlaceholderClick]);

  const handleToolbarClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
      const label = event.currentTarget.dataset.label;
      if (label) {
          handlePlaceholderClick(label);
      }
  }, [handlePlaceholderClick]);

  const handleEffectsClick = useCallback(() => handlePlaceholderClick('Effects/Templates'), [handlePlaceholderClick]);
  const handleUploadClick = useCallback(() => fileInputRef.current?.click(), []);
  const handleAddSoundClick = useCallback(() => handlePlaceholderClick('Add Sound'), [handlePlaceholderClick]);

  const handleFilterClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const filter = event.currentTarget.dataset.filter as VideoFilter | undefined;
    const label = event.currentTarget.title;
    if (filter) {
        setCurrentVideoFilter(filter);
        if (filter !== 'none') {
          toast({
            title: `${label} filter applied`,
            description: "This is a visual placeholder for a real AI filter.",
            duration: 2000
          })
        }
    }
  }, [toast]);

  const filteredFilters = videoFiltersList.filter(f => f.category === activeFilterCategory);

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChangeInternal}>
      <DialogContent className="p-0 m-0 w-full h-full max-w-full max-h-full sm:rounded-none bg-black text-white overflow-hidden shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Create and Upload Video</DialogTitle>
          <DialogDescription>
            Record a new video, upload an existing file, or start a live broadcast from this screen.
          </DialogDescription>
        </DialogHeader>
        <div className="relative w-full h-full">
          {/* Camera Preview (Background) */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            style={getFilterStyle(currentVideoFilter)}
            autoPlay
            muted
            playsInline
          />
          
          {/* Permission States Overlay */}
          {hasCameraPermission === null && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-50">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-white">Requesting camera access...</p>
            </div>
          )}
          {hasCameraPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-destructive/90 p-4 z-50 text-destructive-foreground">
              <X className="h-16 w-16 mb-4" />
              <h3 className="text-xl font-semibold">Camera Access Denied</h3>
              <p className="text-center text-sm mt-1">
                Please allow camera access.
              </p>
            </div>
          )}

          {/* Top Controls */}
          <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-30">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white bg-transparent h-8 w-8 hover:bg-black/50" 
              onClick={() => handleOpenChangeInternal(false)}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 rounded-full px-4 py-1.5 h-auto text-sm" 
              onClick={handleAddSoundClick}
            >
              <Music2 className="mr-2 rtl:ml-2 h-4 w-4" /> إضافة صوت
            </Button>
            <div className="w-8 h-8"></div>
          </div>

          {/* Right Vertical Toolbar */}
          {hasCameraPermission && (
            <div className="absolute right-3 sm:right-4 top-1/4 space-y-6 z-30">
              {RIGHT_TOOLBAR_ITEMS.map(item => (
                <div key={item.id} className="flex flex-col items-center">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-white bg-transparent rounded-full h-8 w-8 p-0 hover:bg-black/30 focus-visible:bg-black/40 focus-visible:ring-1 focus-visible:ring-white" 
                    onClick={handleToolbarClick}
                    data-label={item.label}
                    title={item.label}
                  >
                    <item.icon size={24} strokeWidth={1.5} />
                  </Button>
                </div>
              ))}
            </div>
          )}
          
          {/* Bottom Area */}
          <div className="absolute bottom-0 left-0 right-0 z-30 pb-3 pt-2 px-4 space-y-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
            
            {hasCameraPermission && (
              <>
                {/* Filter Tray */}
                <div className="flex justify-center items-center gap-4 mb-2">
                    <Button 
                        variant={activeFilterCategory === 'Beauty' ? 'secondary' : 'ghost'} 
                        size="sm" 
                        className="rounded-full text-xs h-7 px-3 bg-black/40 text-white backdrop-blur-sm"
                        onClick={() => setActiveFilterCategory('Beauty')}
                    >
                        Beauty
                    </Button>
                    <Button 
                        variant={activeFilterCategory === 'Creative' ? 'secondary' : 'ghost'} 
                        size="sm"
                        className="rounded-full text-xs h-7 px-3 bg-black/40 text-white backdrop-blur-sm"
                        onClick={() => setActiveFilterCategory('Creative')}
                    >
                        Creative
                    </Button>
                </div>
                <ScrollArea className="w-full whitespace-nowrap -mx-1 px-1">
                  <div className="flex space-x-2 pb-2">
                    {filteredFilters.map((f) => (
                      <button
                        key={f.value}
                        data-filter={f.value}
                        onClick={handleFilterClick}
                        className={cn(
                          "w-14 h-14 sm:w-16 sm:h-16 rounded-full flex flex-col items-center justify-center text-[10px] sm:text-xs text-white focus:outline-none transition-all duration-200 shrink-0",
                          "bg-black/40 backdrop-blur-sm hover:bg-black/50 shadow-md",
                          currentVideoFilter === f.value && "ring-2 ring-primary scale-105"
                        )}
                        title={f.label}
                      >
                        {f.category === 'Beauty' ? <Sparkles size={16} className="mb-0.5 text-primary"/> : f.value === 'none' ? <CircleOff size={16} className="mb-0.5 text-gray-400"/> : <Wand2 size={16} className="mb-0.5 text-primary"/>}
                        <span className="truncate w-full px-0.5">{f.label}</span>
                      </button>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" className="h-1.5 [&>div]:bg-white/40"/>
                </ScrollArea>

                {/* Mode/Duration Selectors */}
                <ScrollArea className="w-full whitespace-nowrap -mx-2 px-2">
                  <div className="flex justify-center items-center space-x-4 pb-1">
                    {TIKTOK_UI_MODES.map((mode) => (
                      <button
                        key={mode.id}
                        data-id={mode.id}
                        data-label={mode.label}
                        onClick={handleModeClick}
                        className={cn(
                          "h-auto py-1 text-sm font-semibold transition-all duration-200 shrink-0",
                          activeMode === mode.id ? "text-white" : "text-white/60 hover:text-white"
                        )}
                      >
                        {mode.label}
                        {activeMode === mode.id && <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto mt-1"></div>}
                      </button>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" className="h-0"/>
                </ScrollArea>

                {/* Main Action Buttons (Effects, Record, Upload) */}
                <div className="flex items-center justify-around pt-1 pb-4">
                  <div className="flex flex-col items-center w-20">
                    <Button variant="ghost" className="text-white hover:bg-black/30 h-12 w-12 p-0 rounded-lg bg-black/20 backdrop-blur-sm" onClick={handleEffectsClick}>
                      <ImageIcon size={28} className="text-white/90"/>
                    </Button>
                    <span className="text-xs text-white/90 mt-1.5">المؤثرات</span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    onClick={toggleRecord}
                    className="h-20 w-20 rounded-full p-0 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    aria-label={isRecording ? 'Stop Recording' : 'Start Recording'}
                  >
                    <div className={cn(
                      "h-full w-full rounded-full border-[6px] border-white flex items-center justify-center transition-all duration-200",
                      isRecording ? "bg-transparent border-white/70" : "bg-transparent hover:border-gray-300",
                    )}>
                      {!isRecording && <div className="h-full w-full rounded-full bg-red-500"></div>}
                    </div>
                  </Button>
                  
                  <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelectForUpload}
                      accept="video/*,image/*"
                      className="hidden"
                      id="tiktok-upload-input"
                  />
                  <div className="flex flex-col items-center w-20">
                    <Button variant="ghost" className="text-white hover:bg-black/30 h-12 w-12 p-0 rounded-lg bg-black/20 backdrop-blur-sm" onClick={handleUploadClick}>
                      <UploadCloud size={28} className="text-white/90"/>
                    </Button>
                    <span className="text-xs text-white/90 mt-1.5">تحميل</span>
                  </div>
                </div>

                {/* Bottom Tabs */}
                <div className="flex justify-center items-center space-x-12 text-base font-bold">
                    <button onClick={() => setActiveBottomTab('post')} className={cn("transition-colors", activeBottomTab === 'post' ? 'text-white' : 'text-white/60')}>
                        منشور
                    </button>
                    <button onClick={handleLiveClick} className={cn("transition-colors text-white/60 hover:text-white")}>
                        LIVE
                    </button>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
