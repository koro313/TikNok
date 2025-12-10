import type { CSSProperties } from 'react';

export type VideoFilter = 
  | 'none' 
  | 'grayscale' 
  | 'sepia' 
  | 'invert'
  | 'brightness'
  | 'contrast'
  | 'saturate'
  | 'blur'
  | 'hue-rotate'
  // Placeholders for combined/beauty filters
  | 'contrast-saturate'
  | 'brightness-saturate'
  | 'hue-saturate';

export interface FilterInfo {
  label: string;
  value: VideoFilter;
  category: 'Creative' | 'Beauty';
  imageUrl: string;
}

export const videoFiltersList: FilterInfo[] = [
  { label: 'Normal', value: 'none', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-none/48/48' },
  { label: 'Skin Smooth', value: 'contrast-saturate', category: 'Beauty', imageUrl: 'https://picsum.photos/seed/filter-smooth/48/48' },
  { label: 'Radiant', value: 'brightness-saturate', category: 'Beauty', imageUrl: 'https://picsum.photos/seed/filter-radiant/48/48' },
  { label: 'Makeup', value: 'hue-saturate', category: 'Beauty', imageUrl: 'https://picsum.photos/seed/filter-makeup/48/48' },
  { label: 'Grayscale', value: 'grayscale', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-grayscale/48/48' },
  { label: 'Sepia', value: 'sepia', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-sepia/48/48' },
  { label: 'Invert', value: 'invert', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-invert/48/48' },
  { label: 'Bright', value: 'brightness', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-bright/48/48' },
  { label: 'Contrast', value: 'contrast', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-contrast/48/48' },
  { label: 'Saturate', value: 'saturate', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-saturate/48/48' },
  { label: 'Blur', value: 'blur', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-blur/48/48' },
  { label: 'Hue', value: 'hue-rotate', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-hue/48/48' },
];

export const getFilterStyle = (f: VideoFilter): CSSProperties => {
    switch (f) {
      case 'none': return { filter: 'none' };
      case 'grayscale': case 'sepia': case 'invert': case 'saturate': case 'contrast':
        return { filter: `${f}(100%)` };
      case 'brightness': return { filter: 'brightness(150%)' };
      case 'blur': return { filter: 'blur(3px)' };
      case 'hue-rotate': return { filter: 'hue-rotate(90deg)' };
      case 'contrast-saturate': return { filter: 'contrast(110%) saturate(110%)' };
      case 'brightness-saturate': return { filter: 'brightness(110%) saturate(120%)' };
      case 'hue-saturate': return { filter: 'hue-rotate(-5deg) saturate(115%)' };
      default: return { filter: 'none' };
    }
};
