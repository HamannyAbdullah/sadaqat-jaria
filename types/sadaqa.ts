export interface SadaqaPageRecord {
  id: string;
  slug: string;
  deceased_name: string;
  dua_text: string;
  image_url: string;
  theme: 'emerald' | 'midnight' | 'parchment';
  tasbeeh_count: number;
  status: 'active' | 'pending';
  created_at: string;
  nostalgiaPhotos?: string[];
}

export interface DhikrItem {
  id: string;
  name: string;
  target: number;
  virtue: string;
}

export interface SurahItem {
  number: number;
  name: string;
  englishName: string;
  type: "مكية" | "مدنية";
  totalVerses: number;
  textArabic: string;
  virtue?: string;
}

export interface Reciter {
  id: string;
  name: string;
  serverUrl: string;
  localPath?: string;
}

export interface HadithItem {
  id: string;
  book: string;
  number: string;
  chapter: string;
  text: string;
  benefit: string;
}

export interface GlobalLanguageItem {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  dawahTitle: string;
  summary: string;
  quranLink: string;
  guideUrl: string;
}

export interface CityPrayer {
  city: string;
  country: string;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  qiblaAngle: number;
}

export interface SignLanguageLesson {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  embedUrl: string;
  description: string;
}
