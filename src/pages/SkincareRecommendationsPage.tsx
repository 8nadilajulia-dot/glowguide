import React, { useState } from 'react';
import { Moon, Sparkles, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKIN_CONCERN_DETAILS } from '../data/analysisData';
import { getRecommendedSkincare } from '../utils/ruleEngine';
import { ProductCard } from '../components/ProductCard';
import { ProductSectionTabs } from '../components/ProductSectionTabs';
import type { SkincareCategory } from '../types';

const SKINCARE_CATEGORIES: ('Semua' | SkincareCategory)[] = [
  'Semua',
  'Pembersih wajah',
  'Toner',
  'Serum',
  'Pelembap',
  'Tabir surya',
];

export const SkincareRecommendationsPage: React.FC = () => {
  const { user, navigate } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | SkincareCategory
  >('Semua');
  const [routineFilter, setRoutineFilter] = useState<'semua' | 'pagi' | 'malam'>(
    'semua'
  );

  const recommended = getRecommendedSkincare(
    user?.skinType,
    user?.skinConcerns
  );

  const filtered = recommended.filter((p) => {
    const matchCat =
      selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchTime =
      routineFilter === 'semua' ||
      (p.routineTime && p.routineTime.includes(routineFilter));
    return matchCat && matchTime;
  });

  const morningPick = recommended.filter((p) =>
    p.routineTime?.includes('pagi')
  );
  const nightPick = recommended.filter((p) =>
    p.routineTime?.includes('malam')
  );

  const neededIngredients = Array.from(
    new Set(
      (user?.skinConcerns || []).flatMap(
        (c) => SKIN_CONCERN_DETAILS[c]?.ingredients || []
      )
    )
  );

  return (
    <div className="space-y-6">
      <ProductSectionTabs
        title="Rekomendasi Skincare"
        subtitle="Rekomendasi produk lokal Indonesia sesuai jenis dan permasalahan kulitmu."
      />

      {/* Ringkasan Profil Kulit */}
      <div className="bg-white rounded-3xl border border-pastelPink p-5 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-pastelPinkLight text-cocoa text-xs font-semibold">
              Jenis Kulit: {user?.skinType || 'Belum dianalisis'}
            </span>
            {user?.skinConcerns && user.skinConcerns.length > 0 && (
              <span className="px-3 py-1 rounded-full bg-beige text-cocoa text-xs font-semibold">
                Fokus: {user.skinConcerns.join(', ')}
              </span>
            )}
          </div>

          {neededIngredients.length > 0 && (
            <p className="text-xs text-cocoaMuted">
              <strong className="text-cocoa">Kandungan yang disarankan:</strong>{' '}
              {neededIngredients.join(' • ')}
            </p>
          )}
        </div>

        {!user?.skinType && (
          <button
            type="button"
            onClick={() => navigate('analisis-kulit')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-dustyRose text-white text-xs font-semibold shrink-0 hover:bg-dustyRoseDark"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Analisis Jenis Kulit Dulu</span>
          </button>
        )}
      </div>

      {/* Ringkasan Rutinitas Pagi & Malam */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-beigeLight rounded-3xl border border-pastelPink/60 p-5 space-y-2.5">
          <h2 className="font-display text-lg font-semibold text-cocoa flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-500" />
            <span>Rutinitas Skincare Pagi</span>
          </h2>
          <p className="text-xs text-cocoaMuted">
            Fokus pada pembersihan lembut, hidrasi, dan perlindungan sinar UV.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {morningPick.slice(0, 4).map((p) => (
              <span
                key={p.id}
                className="px-2.5 py-1 rounded-full bg-white text-xs text-cocoa font-medium border border-pastelPink/60"
              >
                {p.category}: {p.brand}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-pastelPinkLight rounded-3xl border border-pastelPink/60 p-5 space-y-2.5">
          <h2 className="font-display text-lg font-semibold text-cocoa flex items-center gap-2">
            <Moon className="w-5 h-5 text-dustyRoseDark" />
            <span>Rutinitas Skincare Malam</span>
          </h2>
          <p className="text-xs text-cocoaMuted">
            Fokus pada pembersihan menyeluruh, perawatan target masalah, dan
            pemulihan kulit.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {nightPick.slice(0, 4).map((p) => (
              <span
                key={p.id}
                className="px-2.5 py-1 rounded-full bg-white text-xs text-cocoa font-medium border border-pastelPink/60"
              >
                {p.category}: {p.brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Kategori & Waktu */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {SKINCARE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-dustyRose text-white'
                  : 'bg-white border border-pastelPink text-cocoa hover:bg-pastelPinkLight'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex p-1 rounded-full bg-white border border-pastelPink self-start">
          {(['semua', 'pagi', 'malam'] as const).map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => setRoutineFilter(time)}
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                routineFilter === time
                  ? 'bg-pastelPink text-cocoa'
                  : 'text-cocoaMuted'
              }`}
            >
              {time === 'semua' ? 'Semua Waktu' : `Rutinitas ${time}`}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Produk */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
