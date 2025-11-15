'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { VideoActions } from '@/components/video-actions';
import { Music, Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

type Video = {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  caption: string;
  videoUrl: string;
  likes: string;
  comments: string;
  shares: string;
  audio: string;
};

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        videoElement.addEventListener('play', handlePlay);
        videoElement.addEventListener('pause', handlePause);

        // Autoplay when video is in view
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    videoElement.play().catch(() => setIsPlaying(false));
                } else {
                    videoElement.pause();
                }
            },
            { threshold: 0.5 }
        );
        observer.observe(videoElement);

        return () => {
            videoElement.removeEventListener('play', handlePlay);
            videoElement.removeEventListener('pause', handlePause);
            observer.unobserve(videoElement);
        };
    }
  }, []);


  return (
    <section onClick={togglePlay} className="relative h-full w-full snap-start flex justify-center items-center cursor-pointer">
       <video
        ref={videoRef}
        src={video.videoUrl}
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

      {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Play className="w-16 h-16 text-white/50" />
          </div>
      )}

      <div className="absolute bottom-20 left-4 right-16 text-white z-10">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border-2 border-white">
            <AvatarImage src={video.user.avatarUrl} alt={`@${video.user.name}`} />
            <AvatarFallback>{video.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="font-bold text-base">@{video.user.name}</p>
        </div>
        <p className="text-sm mt-3 leading-relaxed">{video.caption}</p>
        <div className="flex items-center gap-2 mt-3">
          <Music className="w-4 h-4 animate-pulse" />
          <p className="text-sm font-medium">{video.audio}</p>
        </div>
      </div>

      <div className="absolute bottom-24 right-2 flex flex-col items-center gap-4 z-10">
        <VideoActions
          likes={video.likes}
          comments={video.comments}
          shares={video.shares}
        />
      </div>
    </section>
  );
}
