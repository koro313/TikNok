
"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ProfilePageContent } from './ProfilePageContent';

export default function ProfileRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/profile/me');
  }, [router]);
  
  // Render a loader or a blank page while redirecting.
  return <ProfilePageContent username="me" />;
}

    