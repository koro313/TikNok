// src/components/ui/AppLogoIcon.tsx
'use client';
import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export const AppLogoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
    className={cn("inline-block h-8 w-8 align-middle", props.className)}
  >
    <rect width="80" height="80" fill="black" />
    <path d="M25 30 H 40" stroke="#00FFFF" strokeWidth="4" strokeLinecap="round" />
    <path d="M45 25 V 55 H 60" stroke="#FF0000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
