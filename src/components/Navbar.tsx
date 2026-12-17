import React from 'react';
import {
  Heart,
  Home,
  Sparkles,
  Smile,
  ShoppingBag,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PageId } from '../types';
import { GlowGuideLogo } from './Illustrations';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ReactNode;
  matchPages: PageId[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'beranda',
    label: 'Beranda',
    icon: <Home className="w-4 h-4" />,
    matchPages: ['beranda'],
  },
  {
    id: 'analisis-kulit',
    label: 'Analisis Kulit',
    icon: <Sparkles className="w-4 h-4" />,
    matchPages: ['analisis-kulit', 'permasalahan-kulit'],
  },
  {
    id: 'bentuk-wajah',
    label: 'Bentuk Wajah',
    icon: <Smile className="w-4 h-4" />,
    matchPages: ['bentuk-wajah'],
  },
  {
    id: 'rekomendasi-skincare',
    label: 'Rekomendasi Produk',
    icon: <ShoppingBag className="w-4 h-4" />,
    matchPages: ['rekomendasi-skincare', 'rekomendasi-makeup', 'katalog'],
  },
  {
    id: 'profil',
    label: 'Profil',
    icon: <User className="w-4 h-4" />,
    matchPages: ['profil'],
  },
];

export const Navbar: React.FC = () => {
  const { currentPage, navigate, user } = useApp();
  const favCount = user?.favorites.length ?? 0;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-pastelPink">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('beranda')}
            className="focus:outline-none"
            aria-label="Kembali ke Beranda GlowGuide"
          >
            <GlowGuideLogo size="sm" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchPages.includes(currentPage);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-pastelPink text-cocoa shadow-sm'
                      : 'text-cocoaMuted hover:text-cocoa hover:bg-beigeLight'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('profil')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pastelPinkLight border border-pastelPink text-cocoa text-xs sm:text-sm font-medium hover:bg-pastelPink transition-colors"
              title="Lihat Produk Favorit"
            >
              <Heart className="w-4 h-4 text-dustyRose fill-dustyRose" />
              <span>{favCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-pastelPink px-2 py-1.5 flex justify-around items-center"
        aria-label="Navigasi seluler"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = item.matchPages.includes(currentPage);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-2xl text-[11px] font-medium transition-colors ${
                isActive ? 'text-cocoa bg-pastelPink/70' : 'text-cocoaMuted'
              }`}
            >
              {item.icon}
              <span className="truncate max-w-[68px]">
                {item.id === 'rekomendasi-skincare' ? 'Produk' : item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
