// src/components/ui/VerifiedBadgeIcon.tsx
import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export const VerifiedBadgeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-label="Verified account"
    role="img"
    viewBox="0 0 24 24"
    {...props}
    className={cn("inline-block h-4 w-4 text-cyan-400 align-middle", props.className)}
  >
    {/* Alternative path for the "seal" or "starburst" background */}
    <path
      d="M21.928 12.001c0 1.438-.313 2.8-.882 4.045-.577 1.263-1.372 2.388-2.348 3.342-.984.962-2.126 1.74-3.392 2.308-1.252.56-2.592.895-4.001.904h-.001c-1.418-.009-2.76-.344-4.016-.904-1.265-.568-2.407-1.346-3.392-2.308-.975-.954-1.77-2.079-2.348-3.342-.569-1.245-.882-2.607-.882-4.045s.313-2.8.882-4.045c.577-1.263 1.372-2.388 2.348-3.342.984-.962 2.126-1.74 3.392-2.308 1.255-.56 2.598-.895 4.016-.904h.001c1.409.009 2.749.344 4.001.904 1.265.568 2.407-1.346 3.392-2.308.975.954 1.77-2.079 2.348-3.342.569-1.245.882-2.607.882-4.045z"
      fill="currentColor"
      shapeRendering="geometricPrecision"
    />
    {/* White checkmark path */}
    <path
      d="M9.75 15.207L6.543 12l-1.414 1.414L9.75 18.035l9.164-9.164L17.5 7.457 9.75 15.207z"
      fill="white"
      shapeRendering="geometricPrecision"
    />
  </svg>
);
