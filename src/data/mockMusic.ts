
import { MusicTrack, MusicCategory } from '@/lib/types';

export const musicCategories: MusicCategory[] = [
  { id: 'all', name: { en: 'All', ar: 'الكل' }, emoji: '🎵' },
  { id: 'latmiyat', name: { en: 'Latmiyat & Hussainiyat', ar: 'لطميات وحسينيات' }, emoji: '🏴' },
  { id: 'iraqi', name: { en: 'Iraqi', ar: 'عراقي' }, emoji: '🇮🇶' },
  { id: 'egyptian', name: { en: 'Egyptian', ar: 'مصري' }, emoji: '🇪🇬' },
  { id: 'khaliji', name: { en: 'Gulf', ar: 'خليجي' }, emoji: '🇦🇪' },
  { id: 'pop', name: { en: 'International', ar: 'عالمي' }, emoji: '🌍' },
  { id: 'classic', name: { en: 'Classics', ar: 'طرب أصيل' }, emoji: '🎻' },
  { id: 'chill', name: { en: 'Chill', ar: 'هادئ' }, emoji: '🧘' },
];

const audioPool = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
];

// Helper to generate a stable pseudo-random number based on index to avoid hydration errors
const getStableCount = (index: number, max: number, offset: number = 0) => {
  return Math.floor(((index + 1) * 1234567) % max) + offset;
};

const generateLatmiyat = (count: number): MusicTrack[] => {
  const artists = ['باسم الكربلائي', 'عمار الكناني', 'قحطان البديري', 'مرتضى حرب', 'مسلم الوائلي', 'محمد الحجيرات', 'مهدي رسولي'];
  const titles = [
    'يا بوفاضل', 'تزوروني', 'خطار إجاني', 'يا عباس', 'يمه ذكريني', 'شور حسين', 'قصيدة المشاية', 
    'ليلة الأربعين', 'وداع الحسين', 'صرخة مظلوم', 'أنا العباس', 'يا زينب', 'بين الحرمين'
  ];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `lat-${i}`,
    title: `${titles[i % titles.length]} ${i >= titles.length ? Math.floor(i/titles.length) : ''}`,
    artist: artists[i % artists.length],
    category: 'latmiyat',
    coverUrl: `https://images.unsplash.com/photo-1514525253361-bee8a18744ad?w=300&h=300&fit=crop&sig=${i}`,
    duration: '0:30',
    plays: getStableCount(i, 1000000, 50000),
    audioUrl: audioPool[i % audioPool.length],
  }));
};

const generateIraqi = (count: number): MusicTrack[] => {
  const artists = ['كاظم الساهر', 'ماجد المهندس', 'حسام الرسام', 'سيف نبيل', 'محمد السالم', 'رحمة رياض'];
  const titles = ['عراقي أنا', 'أحبك موت', 'البصرة', 'يا طير', 'مو طبيعي', 'موطني', 'نازل آخذ حقي'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `irq-${i}`,
    title: titles[i % titles.length],
    artist: artists[i % artists.length],
    category: 'iraqi',
    coverUrl: `https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop&sig=${i+100}`,
    duration: '0:15',
    plays: getStableCount(i, 5000000),
    audioUrl: audioPool[(i + 2) % audioPool.length],
  }));
};

const generateGlobal = (count: number): MusicTrack[] => {
  const artists = ['The Weeknd', 'Dua Lipa', 'BTS', 'Eminem', 'Drake', 'Taylor Swift'];
  const titles = ['Blinding Lights', 'Levitating', 'Dynamite', 'Godzilla', 'God\'s Plan', 'Shake It Off'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `glb-${i}`,
    title: titles[i % titles.length],
    artist: artists[i % artists.length],
    category: 'pop',
    coverUrl: `https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop&sig=${i+200}`,
    duration: '0:20',
    plays: getStableCount(i, 100000000),
    audioUrl: audioPool[(i + 4) % audioPool.length],
  }));
};

export const mockTracks: MusicTrack[] = [
  ...generateLatmiyat(300), // مئات اللطميات
  ...generateIraqi(150),    // مئات الأغاني العراقية
  ...generateGlobal(100),   // مئات الأغاني العالمية
];
