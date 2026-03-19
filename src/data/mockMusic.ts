
import { MusicTrack, MusicCategory } from '@/lib/types';

export const musicCategories: MusicCategory[] = [
  { id: 'all', name: { en: 'All', ar: 'الكل' }, emoji: '🎵' },
  { id: 'iraqi', name: { en: 'Iraqi', ar: 'عراقي' }, emoji: '🇮🇶' },
  { id: 'egyptian', name: { en: 'Egyptian', ar: 'مصري' }, emoji: '🇪🇬' },
  { id: 'khaliji', name: { en: 'Gulf', ar: 'خليجي' }, emoji: '🇦🇪' },
  { id: 'levantine', name: { en: 'Levantine', ar: 'شامي' }, emoji: '🇸🇾' },
  { id: 'maghreb', name: { en: 'Maghreb', ar: 'مغربي' }, emoji: '🇲🇦' },
  { id: 'pop', name: { en: 'International Pop', ar: 'بوب عالمي' }, emoji: '🌍' },
  { id: 'kpop', name: { en: 'K-Pop', ar: 'كيبوب' }, emoji: '🇰🇷' },
  { id: 'hiphop', name: { en: 'Hip Hop', ar: 'هيب هوب' }, emoji: '🎤' },
  { id: 'classic', name: { en: 'Classics', ar: 'طرب أصيل' }, emoji: '🎻' },
  { id: 'electronic', name: { en: 'Electronic', ar: 'إلكتروني' }, emoji: '⚡' },
  { id: 'chill', name: { en: 'Chill/Lofi', ar: 'هادئ' }, emoji: '🧘' },
];

export const mockTracks: MusicTrack[] = [
  // --- Iraqi ---
  { id: 'ir1', title: 'نرجيله بصراوي', artist: 'فنان عراقي', category: 'iraqi', coverUrl: 'https://images.unsplash.com/photo-1514525253361-bee8a18744ad?w=300&h=300&fit=crop', duration: '0:15', plays: 1250000 },
  { id: 'ir2', title: 'يا طير', artist: 'كاظم الساهر', category: 'iraqi', coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop', duration: '0:45', plays: 5600000 },
  { id: 'ir3', title: 'مو طبيعي', artist: 'ماجد المهندس', category: 'iraqi', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop', duration: '0:30', plays: 3200000 },
  { id: 'ir4', title: 'البصره', artist: 'حسام الرسام', category: 'iraqi', coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop', duration: '0:20', plays: 1800000 },

  // --- Egyptian ---
  { id: 'eg1', title: 'يا مسهرني', artist: 'سيد مكاوي', category: 'egyptian', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bb92583?w=300&h=300&fit=crop', duration: '0:30', plays: 720000 },
  { id: 'eg2', title: 'الغزالة رايقة', artist: 'كريم محمود', category: 'egyptian', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop', duration: '0:15', plays: 15000000 },
  { id: 'eg3', title: 'قولي غالي', artist: 'تامر حسني', category: 'egyptian', coverUrl: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=300&h=300&fit=crop', duration: '0:40', plays: 4500000 },

  // --- Gulf ---
  { id: 'kh1', title: 'ليلة لو باقي ليلة', artist: 'عبد الرب إدريس', category: 'khaliji', coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop', duration: '0:45', plays: 560000 },
  { id: 'kh2', title: 'عاش سلمان', artist: 'راشد الماجد', category: 'khaliji', coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop', duration: '0:30', plays: 8900000 },

  // --- International Pop ---
  { id: 'p1', title: 'Stay With Me', artist: 'Sam Smith', category: 'pop', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop', duration: '0:30', plays: 2100000 },
  { id: 'p2', title: 'Blinding Lights', artist: 'The Weeknd', category: 'pop', coverUrl: 'https://images.unsplash.com/photo-1514525253361-bee8a18744ad?w=300&h=300&fit=crop', duration: '0:25', plays: 120000000 },
  { id: 'p3', title: 'Levitating', artist: 'Dua Lipa', category: 'pop', coverUrl: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=300&h=300&fit=crop', duration: '0:20', plays: 85000000 },

  // --- K-Pop ---
  { id: 'kp1', title: 'Dynamite', artist: 'BTS', category: 'kpop', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop', duration: '0:30', plays: 95000000 },
  { id: 'kp2', title: 'How You Like That', artist: 'BLACKPINK', category: 'kpop', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bb92583?w=300&h=300&fit=crop', duration: '0:20', plays: 78000000 },

  // --- Hip Hop ---
  { id: 'hh1', title: 'Godzilla', artist: 'Eminem', category: 'hiphop', coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop', duration: '0:30', plays: 45000000 },
  { id: 'hh2', title: 'Sicko Mode', artist: 'Travis Scott', category: 'hiphop', coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop', duration: '0:40', plays: 67000000 },

  // --- Electronic ---
  { id: 'el1', title: 'Cyberpunk Beats', artist: 'Neon Soul', category: 'electronic', coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop', duration: '0:15', plays: 1500000 },
  { id: 'el2', title: 'Titanium', artist: 'David Guetta', category: 'electronic', coverUrl: 'https://images.unsplash.com/photo-1514525253361-bee8a18744ad?w=300&h=300&fit=crop', duration: '0:35', plays: 32000000 },

  // --- Chill ---
  { id: 'ch1', title: 'Midnight Chill', artist: 'Lofi Girl', category: 'chill', coverUrl: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=300&h=300&fit=crop', duration: '0:60', plays: 3400000 },
  { id: 'ch2', title: 'Coffee Shop Vibes', artist: 'Chill Master', category: 'chill', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bb92583?w=300&h=300&fit=crop', duration: '0:50', plays: 1200000 },

  // --- Classics ---
  { id: 'cl1', title: 'كلثوميات مختارة', artist: 'أم كلثوم', category: 'classic', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop', duration: '0:60', plays: 890000 },
  { id: 'cl2', title: 'أعطني الناي', artist: 'فيروز', category: 'classic', coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop', duration: '0:40', plays: 5600000 },
];
