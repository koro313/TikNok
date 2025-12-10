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
}

export const videoFiltersList: FilterInfo[] = [
  { label: 'Normal', value: 'none', category: 'Creative' },
  { label: 'Skin Smooth', value: 'contrast-saturate', category: 'Beauty' },
  { label: 'Radiant', value: 'brightness-saturate', category: 'Beauty' },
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
