export type PageId =
  | 'welcome'
  | 'beranda'
  | 'analisis-kulit'
  | 'permasalahan-kulit'
  | 'bentuk-wajah'
  | 'rekomendasi-skincare'
  | 'rekomendasi-makeup'
  | 'katalog'
  | 'profil';

export type SkinType =
  | 'Kulit Berminyak'
  | 'Kulit Kering'
  | 'Kulit Kombinasi'
  | 'Kulit Normal'
  | 'Kulit Sensitif';

export type SkinConcern =
  | 'Jerawat'
  | 'Komedo'
  | 'Kulit kusam'
  | 'Bekas jerawat'
  | 'Kulit kering'
  | 'Warna kulit tidak merata'
  | 'Lapisan pelindung kulit terganggu';

export type FaceShape =
  | 'Oval'
  | 'Bulat'
  | 'Persegi'
  | 'Hati'
  | 'Berlian'
  | 'Panjang';

export type SkinTone =
  | 'Terang (Fair)'
  | 'Kuning Langsat (Light-Medium)'
  | 'Sawo Matang (Medium-Tan)'
  | 'Gelap (Deep)';

export type Undertone = 'Sejuk (Cool)' | 'Hangat (Warm)' | 'Netral (Neutral)';

export type SkincareCategory =
  | 'Pembersih wajah'
  | 'Toner'
  | 'Serum'
  | 'Pelembap'
  | 'Tabir surya';

export type MakeupCategory =
  | 'Alas bedak'
  | 'Bedak'
  | 'Perona pipi'
  | 'Pembentukan wajah'
  | 'Perona mata'
  | 'Lipstik'
  | 'Pensil alis';

export type ProductType = 'skincare' | 'makeup';

export interface Product {
  id: string;
  name: string;
  brand: string;
  type: ProductType;
  category: SkincareCategory | MakeupCategory;
  price: number;
  description: string;
  keyIngredients: string[];
  benefits: string[];
  usage: string;
  suitableSkinTypes: SkinType[];
  targetConcerns: SkinConcern[];
  suitableUndertones?: Undertone[];
  warning?: string;
  routineTime?: ('pagi' | 'malam')[];
  accentColor: string;
}

export interface AnalysisHistoryItem {
  id: string;
  date: string;
  category: 'Jenis Kulit' | 'Permasalahan Kulit' | 'Bentuk Wajah';
  summary: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  skinType?: SkinType;
  skinConcerns: SkinConcern[];
  faceShape?: FaceShape;
  skinTone?: SkinTone;
  undertone?: Undertone;
  favorites: string[];
  history: AnalysisHistoryItem[];
  isGuest?: boolean;
}

export interface BeautyArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  tips: string[];
}
