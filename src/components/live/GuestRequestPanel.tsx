"use client";

import React, { useCallback } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from "@/hooks/use-toast";
import type { User } from '@/lib/types';
import { Check, X } from 'lucide-react';
import { VerifiedBadgeIcon } from '../ui/VerifiedBadgeIcon';

interface GuestRequestPanelProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  requests: User[];
}

export function GuestRequestPanel({ isOpen, onOpenChange, requests }: GuestRequestPanelProps) {
  const { toast } = useToast();

  const handleRequest = useCallback((user: User, accepted: boolean) => {
    toast({
      title: `Request ${accepted ? 'Accepted' : 'Declined'} (Demo)`,
      description: `${user.name} has been ${accepted ? 'added to the broadcast' : 'declined'}.`,
    });
    // In a real app, you'd remove the user from the list here.
  }, [toast]);

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="bg-card/90 backdrop-blur-sm text-card-foreground border-t-border rounded-t-lg h-3/4 flex flex-col">
        <SheetHeader className="text-left">
          <SheetTitle className="text-primary">Guest Requests ({requests.length})</SheetTitle>
          <SheetDescription>
            Viewers who want to join your LIVE broadcast. This is a demonstration.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1 my-4">
          <div className="space-y-3 pr-4">
            {requests.length > 0 ? requests.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.substring(0, 1)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-foreground">{user.name}</p>
                        {user.isVerified && <VerifiedBadgeIcon className="h-3.5 w-3.5" />}
                    </div>
                    <p className="text-xs text-muted-foreground">@{user.username}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="destructive" className="h-8 w-8 rounded-full" onClick={() => handleRequest(user, false)}>
                    <X className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="default" className="h-8 w-8 rounded-full bg-green-600 hover:bg-green-700" onClick={() => handleRequest(user, true)}>
                    <Check className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )) : (
              <p className="text-center text-muted-foreground py-8">No pending guest requests.</p>
            )}
          </div>
        </ScrollArea>
        <SheetFooter>
          <Button variant="outline" className="w-full" onClick={() => onOpenChange(false)}>Close</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
