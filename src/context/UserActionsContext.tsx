
'use client';

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { mockVideos } from '@/data/mockVideos';

interface UserActionsContextType {
  followedUsers: Set<string>;
  toggleFollow: (userId: string) => void;
  isFollowing: (userId:string) => boolean;
  likedVideos: Set<string>;
  toggleLike: (videoId: string) => void;
  isLiked: (videoId: string) => boolean;
}

const UserActionsContext = createContext<UserActionsContextType | undefined>(undefined);

export function UserActionsProvider({ children }: { children: ReactNode }) {
  const [followedUsers, setFollowedUsers] = useState<Set<string>>(new Set());
  const [likedVideos, setLikedVideos] = useState<Set<string>>(() => {
    const initialLikes = new Set<string>();
    mockVideos.forEach(v => {
        if (v.isLiked) {
            initialLikes.add(v.id);
        }
    });
    return initialLikes;
  });

  const toggleFollow = useCallback((userId: string) => {
    setFollowedUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  }, []);

  const toggleLike = useCallback((videoId: string) => {
    setLikedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
      } else {
        newSet.add(videoId);
      }
      return newSet;
    });
  }, []);

  const isFollowing = useCallback((userId: string) => {
    return followedUsers.has(userId);
  }, [followedUsers]);

  const isLiked = useCallback((videoId: string) => {
    return likedVideos.has(videoId);
  }, [likedVideos]);

  return (
    <UserActionsContext.Provider value={{ followedUsers, toggleFollow, isFollowing, likedVideos, toggleLike, isLiked }}>
      {children}
    </UserActionsContext.Provider>
  );
}

export function useUserActions() {
  const context = useContext(UserActionsContext);
  if (context === undefined) {
    throw new Error('useUserActions must be used within a UserActionsProvider');
  }
  return context;
}
