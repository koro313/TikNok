// src/components/ui/h-coin-icon.tsx
'use client';
import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export const HCoinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
    className={cn("inline-block h-4 w-4 align-middle", props.className)}
  >
    {/* Main coin body with a more pronounced edge */}
    <circle
      cx="12"
      cy="12"
      r="10" /* Outer radius of the coin */
      fill="hsl(var(--accent))" /* Fill with the main accent gold */
      stroke="hsl(48, 85%, 50%)" /* Stroke with a darker gold for the edge */
      strokeWidth="2" /* Make the edge more pronounced */
    />
    {/* Inner highlight to give a slight 3D/beveled feel */}
    <circle
      cx="12"
      cy="12"
      r="8.5" /* Slightly smaller radius for the inner highlight */
      fill="none"
      stroke="hsl(48, 95%, 70%)" /* Stroke with a lighter, brighter gold */
      strokeWidth="0.75" /* Thin highlight line */
      opacity="0.7" /* Make highlight a bit subtle */
    />
    <text
      x="50%"
      y="50%"
      dominantBaseline="central"
      textAnchor="middle"
      fontSize="17"
      fontWeight="bold"
      fontFamily="'Times New Roman', serif"
      fill="hsl(var(--accent-foreground))"
      stroke="hsl(var(--accent-foreground))"
      strokeWidth="0.2"
      strokeLinejoin="round" // Smoother corners for the stroke
    >
      𝓗
    </text>
  </svg>
);
