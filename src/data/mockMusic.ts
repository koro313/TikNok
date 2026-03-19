
import { MusicTrack, MusicCategory } from '@/lib/types';

export const musicCategories: MusicCategory[] = [
  { id: 'all', name: { en: 'All', ar: 'الكل' }, emoji: '🎵' },
  { id: 'quran', name: { en: 'Holy Quran', ar: 'القرآن الكريم' }, emoji: '🕋' },
  { id: 'latmiyat', name: { en: 'Latmiyat', ar: 'لطميات وحسينيات' }, emoji: '🏴' },
  { id: 'poems', name: { en: 'Poems', ar: 'قصائد وشعر' }, emoji: '🖋️' },
  { id: 'iraqi', name: { en: 'Iraqi Songs', ar: 'أغاني عراقية' }, emoji: '🇮🇶' },
  { id: 'rural', name: { en: 'Rural Folk', ar: 'أغاني ريفية' }, emoji: '🌾' },
  { id: 'khaliji', name: { en: 'Gulf', ar: 'خليجي' }, emoji: '🇦🇪' },
  { id: 'egyptian', name: { en: 'Egyptian', ar: 'مصري' }, emoji: '🇪🇬' },
  { id: 'pop', name: { en: 'Global Pop', ar: 'عالمي' }, emoji: '🌍' },
  { id: 'classic', name: { en: 'Classics', ar: 'طرب أصيل' }, emoji: '🎻' },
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
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
];

// Helper to generate a stable pseudo-random number based on index to avoid hydration errors
const getStableCount = (index: number, max: number, offset: number = 0) => {
  return Math.floor(((index + 1) * 1234567) % max) + offset;
};

const generateQuran = (count: number): MusicTrack[] => {
  const reciters = ['عبد الباسط عبد الصمد', 'محمد صديق المنشاوي', 'سعود الشريم', 'عبد الرحمن السديس', 'محمود خليل الحصري', 'ياسر الدوسري', 'ماهر المعيقلي'];
  const surahs = ['سورة البقرة', 'سورة يس', 'سورة الكهف', 'سورة الرحمن', 'سورة الواقعة', 'سورة الملك', 'سورة يوسف', 'سورة مريم'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `qur-${i}`,
    title: `${surahs[i % surahs.length]} - تلاوة خاشعة`,
    artist: reciters[i % reciters.length],
    category: 'quran',
    coverUrl: `https://images.unsplash.com/photo-1584281723358-461f75558aa6?w=300&h=300&fit=crop&sig=${i+500}`,
    duration: '45:00',
    plays: getStableCount(i, 5000000, 100000),
    audioUrl: audioPool[i % 5], // Use first 5 for Quran
  }));
};

const generateLatmiyat = (count: number): MusicTrack[] => {
  const artists = ['باسم الكربلائي', 'عمار الكناني', 'قحطان البديري', 'مرتضى حرب', 'مسلم الوائلي', 'محمد الحجيرات', 'مهدي رسولي'];
  const titles = ['يا بوفاضل', 'تزوروني', 'خطار إجاني', 'يا عباس', 'يمه ذكريني', 'شور حسين', 'قصيدة المشاية', 'ليلة الأربعين'];
  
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

const generatePoems = (count: number): MusicTrack[] => {
  const poets = ['نزار قباني', 'محمود درويش', 'بدر شاكر السياب', 'المتنبي', 'مظفر النواب', 'عبد الرزاق عبد الواحد'];
  const titles = ['قصيدة حب', 'في حب الوطن', 'رسالة من تحت الماء', 'لا تعتذر', 'القدس', 'عاشق من فلسطين'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `poe-${i}`,
    title: titles[i % titles.length],
    artist: poets[i % poets.length],
    category: 'poems',
    coverUrl: `https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=300&h=300&fit=crop&sig=${i+600}`,
    duration: '0:45',
    plays: getStableCount(i, 200000, 10000),
    audioUrl: audioPool[(i + 3) % audioPool.length],
  }));
};

const generateIraqi = (count: number): MusicTrack[] => {
  const artists = ['كاظم الساهر', 'ماجد المهندس', 'حسام الرسام', 'سيف نبيل', 'محمد السالم', 'رحمة رياض', 'حاتم العراقي'];
  const titles = ['عراقي أنا', 'أحبك موت', 'البصرة', 'يا طير', 'مو طبيعي', 'موطني', 'نازل آخذ حقي', 'عبرت الشط'];
  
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

const generateRural = (count: number): MusicTrack[] => {
  const artists = ['داخل حسن', 'حضيري أبو عزيز', 'ناصر حكيم', 'سعدي الحلي', 'ياس خضر'];
  const titles = ['يا حريمة', 'تايبين', 'على شط الفرات', 'حن وأنا أحن', 'مرينة بيكم حمد'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `rur-${i}`,
    title: titles[i % titles.length],
    artist: artists[i % artists.length],
    category: 'rural',
    coverUrl: `https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop&sig=${i+700}`,
    duration: '0:40',
    plays: getStableCount(i, 800000, 20000),
    audioUrl: audioPool[(i + 5) % audioPool.length],
  }));
};

const generateGlobal = (count: number): MusicTrack[] => {
  const artists = ['The Weeknd', 'Dua Lipa', 'BTS', 'Eminem', 'Drake', 'Taylor Swift', 'Bad Bunny'];
  const titles = ['Blinding Lights', 'Levitating', 'Dynamite', 'Godzilla', 'God\'s Plan', 'Shake It Off', 'Dakiti'];
  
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
  ...generateQuran(200),    // مئات من سور القرآن الكريم وأشهر القراء
  ...generateLatmiyat(300), // مئات اللطميات
  ...generatePoems(150),    // مئات القصائد
  ...generateIraqi(200),    // مئات الأغاني العراقية
  ...generateRural(150),    // مئات الأغاني الريفية
  ...generateGlobal(150),   // مئات الأغاني العالمية
];
