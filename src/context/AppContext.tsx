import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getSavedActiveProfile,
  loginUser,
  logoutUser,
  registerUser,
  saveActiveProfileLocally,
  syncUserProfile,
} from '../services/firebase';
import type {
  AnalysisHistoryItem,
  FaceShape,
  PageId,
  Product,
  SkinConcern,
  SkinTone,
  SkinType,
  Undertone,
  UserProfile,
} from '../types';

interface AppContextValue {
  user: UserProfile | null;
  currentPage: PageId;
  navigate: (page: PageId) => void;
  selectedProduct: Product | null;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;
  startAsGuest: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateSkinTypeResult: (skinType: SkinType) => void;
  updateSkinConcernsResult: (concerns: SkinConcern[]) => void;
  updateFaceShapeResult: (faceShape: FaceShape) => void;
  updateProfileInfo: (updates: {
    name?: string;
    skinTone?: SkinTone;
    undertone?: Undertone;
    skinType?: SkinType;
    faceShape?: FaceShape;
    skinConcerns?: SkinConcern[];
  }) => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  getProductImage: (productId: string) => string | undefined;
  setProductImage: (productId: string, imageUrl: string) => void;
  resetProductImage: (productId: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const DEFAULT_GUEST_PROFILE: UserProfile = {
  uid: 'guest_glowguide',
  name: 'Sahabat Glow',
  email: 'tamu@glowguide.id',
  skinConcerns: [],
  favorites: [],
  history: [],
  isGuest: true,
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserProfile | null>(() =>
    getSavedActiveProfile()
  );
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    getSavedActiveProfile() ? 'beranda' : 'welcome'
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('glowguide_product_images_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const navigate = (page: PageId) => {
    if (page !== 'welcome' && !user) {
      const guest = { ...DEFAULT_GUEST_PROFILE };
      setUser(guest);
      saveActiveProfileLocally(guest);
    }
    setCurrentPage(page);
  };

  const persistProfile = (updated: UserProfile) => {
    setUser(updated);
    void syncUserProfile(updated);
  };

  const startAsGuest = () => {
    const existing = getSavedActiveProfile();
    if (existing) {
      setUser(existing);
    } else {
      const guest = { ...DEFAULT_GUEST_PROFILE };
      setUser(guest);
      saveActiveProfileLocally(guest);
    }
    setCurrentPage('beranda');
  };

  const login = async (email: string, password: string) => {
    const profile = await loginUser(email, password);
    setUser(profile);
    setCurrentPage('beranda');
  };

  const register = async (name: string, email: string, password: string) => {
    const profile = await registerUser(name, email, password);
    setUser(profile);
    setCurrentPage('beranda');
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setCurrentPage('welcome');
  };

  const createHistoryEntry = (
    category: AnalysisHistoryItem['category'],
    summary: string
  ): AnalysisHistoryItem => ({
    id: `hist_${Date.now()}`,
    date: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    category,
    summary,
  });

  const updateSkinTypeResult = (skinType: SkinType) => {
    const base = user || { ...DEFAULT_GUEST_PROFILE };
    const updated: UserProfile = {
      ...base,
      skinType,
      history: [
        createHistoryEntry('Jenis Kulit', `Hasil analisis: ${skinType}`),
        ...base.history,
      ].slice(0, 15),
    };
    persistProfile(updated);
  };

  const updateSkinConcernsResult = (concerns: SkinConcern[]) => {
    const base = user || { ...DEFAULT_GUEST_PROFILE };
    const summary =
      concerns.length > 0
        ? `Permasalahan dipilih: ${concerns.join(', ')}`
        : 'Belum ada permasalahan dipilih';
    const updated: UserProfile = {
      ...base,
      skinConcerns: concerns,
      history: [
        createHistoryEntry('Permasalahan Kulit', summary),
        ...base.history,
      ].slice(0, 15),
    };
    persistProfile(updated);
  };

  const updateFaceShapeResult = (faceShape: FaceShape) => {
    const base = user || { ...DEFAULT_GUEST_PROFILE };
    const updated: UserProfile = {
      ...base,
      faceShape,
      history: [
        createHistoryEntry('Bentuk Wajah', `Bentuk wajah: ${faceShape}`),
        ...base.history,
      ].slice(0, 15),
    };
    persistProfile(updated);
  };

  const updateProfileInfo = (updates: {
    name?: string;
    skinTone?: SkinTone;
    undertone?: Undertone;
    skinType?: SkinType;
    faceShape?: FaceShape;
    skinConcerns?: SkinConcern[];
  }) => {
    const base = user || { ...DEFAULT_GUEST_PROFILE };
    const updated: UserProfile = {
      ...base,
      ...updates,
    };
    persistProfile(updated);
  };

  const toggleFavorite = (productId: string) => {
    const base = user || { ...DEFAULT_GUEST_PROFILE };
    const exists = base.favorites.includes(productId);
    const nextFavorites = exists
      ? base.favorites.filter((id) => id !== productId)
      : [...base.favorites, productId];
    persistProfile({
      ...base,
      favorites: nextFavorites,
    });
  };

  const isFavorite = (productId: string) => {
    return user ? user.favorites.includes(productId) : false;
  };

  const getProductImage = (productId: string) => customImages[productId];

  const setProductImage = (productId: string, imageUrl: string) => {
    setCustomImages((prev) => {
      const next = { ...prev, [productId]: imageUrl };
      localStorage.setItem('glowguide_product_images_v1', JSON.stringify(next));
      return next;
    });
  };

  const resetProductImage = (productId: string) => {
    setCustomImages((prev) => {
      const next = { ...prev };
      delete next[productId];
      localStorage.setItem('glowguide_product_images_v1', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        currentPage,
        navigate,
        selectedProduct,
        openProductDetail: (p) => setSelectedProduct(p),
        closeProductDetail: () => setSelectedProduct(null),
        startAsGuest,
        login,
        register,
        logout,
        updateSkinTypeResult,
        updateSkinConcernsResult,
        updateFaceShapeResult,
        updateProfileInfo,
        toggleFavorite,
        isFavorite,
        getProductImage,
        setProductImage,
        resetProductImage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp harus digunakan di dalam AppProvider');
  }
  return ctx;
}
