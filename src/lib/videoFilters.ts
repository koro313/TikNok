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
  | 'contrast-saturate'
  | 'brightness-saturate'
  | 'hue-saturate'
  | 'dreamy'
  | 'vintage'
  | 'ocean'
  | 'forest'
  | 'sunset'
  | 'cyberpunk'
  | 'noir'
  | 'soft-glow'
  | 'high-key'
  | 'dramatic'
  | 'cool-mist'
  | 'warm-soul';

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
  { label: 'Soft Glow', value: 'soft-glow', category: 'Beauty', imageUrl: 'https://picsum.photos/seed/filter-glow/48/48' },
  { label: 'High Key', value: 'high-key', category: 'Beauty', imageUrl: 'https://picsum.photos/seed/filter-high/48/48' },
  { label: 'Dreamy', value: 'dreamy', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-dreamy/48/48' },
  { label: 'Vintage', value: 'vintage', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-vintage/48/48' },
  { label: 'Sunset', value: 'sunset', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-sunset/48/48' },
  { label: 'Cyberpunk', value: 'cyberpunk', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-cyber/48/48' },
  { label: 'Noir', value: 'noir', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-noir/48/48' },
  { label: 'Ocean', value: 'ocean', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-ocean/48/48' },
  { label: 'Forest', value: 'forest', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-forest/48/48' },
  { label: 'Dramatic', value: 'dramatic', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-drama/48/48' },
  { label: 'Cool Mist', value: 'cool-mist', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-cool/48/48' },
  { label: 'Warm Soul', value: 'warm-soul', category: 'Creative', imageUrl: 'https://picsum.photos/seed/filter-warm/48/48' },
];

export const getFilterStyle = (f: VideoFilter): CSSProperties => {
    switch (f) {
      case 'none': return { filter: 'none' };
      case 'grayscale': return { filter: 'grayscale(100%)' };
      case 'sepia': return { filter: 'sepia(100%)' };
      case 'invert': return { filter: 'invert(100%)' };
      case 'brightness': return { filter: 'brightness(150%)' };
      case 'blur': return { filter: 'blur(3px)' };
      case 'hue-rotate': return { filter: 'hue-rotate(90deg)' };
      case 'contrast-saturate': return { filter: 'contrast(110%) saturate(110%)' };
      case 'brightness-saturate': return { filter: 'brightness(110%) saturate(120%)' };
      case 'hue-saturate': return { filter: 'hue-rotate(-5deg) saturate(115%)' };
      case 'soft-glow': return { filter: 'brightness(115%) contrast(90%) saturate(110%)' };
      case 'high-key': return { filter: 'brightness(130%) contrast(85%) saturate(90%)' };
      case 'dreamy': return { filter: 'brightness(110%) saturate(130%) blur(1px)' };
      case 'vintage': return { filter: 'sepia(30%) contrast(90%) brightness(95%)' };
      case 'sunset': return { filter: 'sepia(40%) saturate(150%) brightness(90%)' };
      case 'cyberpunk': return { filter: 'hue-rotate(180deg) saturate(200%) contrast(120%)' };
      case 'noir': return { filter: 'grayscale(100%) contrast(150%)' };
      case 'ocean': return { filter: 'hue-rotate(160deg) saturate(120%)' };
      case 'forest': return { filter: 'hue-rotate(60deg) saturate(110%) contrast(110%)' };
      case 'dramatic': return { filter: 'contrast(160%) brightness(80%)' };
      case 'cool-mist': return { filter: 'hue-rotate(10deg) saturate(80%) brightness(110%) contrast(90%)' };
      case 'warm-soul': return { filter: 'sepia(20%) saturate(120%) contrast(105%)' };
      default: return { filter: 'none' };
    }
};
