import React, { useMemo, useState } from 'react';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import { ALL_BRANDS, PRODUCTS } from '../data/products';
import { ALL_SKIN_CONCERNS } from '../data/analysisData';
import { ProductCard } from '../components/ProductCard';
import { ProductSectionTabs } from '../components/ProductSectionTabs';
import type { SkinConcern, SkinType } from '../types';

const SKIN_TYPES: SkinType[] = [
  'Kulit Berminyak',
  'Kulit Kering',
  'Kulit Kombinasi',
  'Kulit Normal',
  'Kulit Sensitif',
];

export const CatalogPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState('Semua');
  const [category, setCategory] = useState('Semua');
  const [skinType, setSkinType] = useState('Semua');
  const [concern, setConcern] = useState('Semua');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>(
    'default'
  );

  const allCategories = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.category))),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.keyIngredients.some((i) => i.toLowerCase().includes(q));

      const matchBrand = brand === 'Semua' || p.brand === brand;
      const matchCat = category === 'Semua' || p.category === category;
      const matchSkin =
        skinType === 'Semua' ||
        p.suitableSkinTypes.includes(skinType as SkinType);
      const matchConcern =
        concern === 'Semua' ||
        p.targetConcerns.includes(concern as SkinConcern);

      return matchQuery && matchBrand && matchCat && matchSkin && matchConcern;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [query, brand, category, skinType, concern, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setBrand('Semua');
    setCategory('Semua');
    setSkinType('Semua');
    setConcern('Semua');
    setSortBy('default');
  };

  return (
    <div className="space-y-6">
      <ProductSectionTabs
        title="Katalog Produk Kecantikan"
        subtitle="Jelajahi produk skincare dan makeup dari berbagai merek lokal Indonesia."
      />

      {/* Pencarian & Filter */}
      <section className="bg-white rounded-3xl border border-pastelPink p-5 shadow-soft space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-cocoaMuted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama produk, merek, atau kandungan (misal: Niacinamide)..."
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/30 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-dustyRoseDark shrink-0" />
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as 'default' | 'price-asc' | 'price-desc'
                )
              }
              aria-label="Urutkan produk"
              className="px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-white text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
            >
              <option value="default">Urutan Rekomendasi</option>
              <option value="price-asc">Harga: Termurah ke Termahal</option>
              <option value="price-desc">Harga: Termahal ke Termurah</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-semibold text-cocoaMuted mb-1">
              Merek Lokal
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-3 py-2 rounded-2xl border border-pastelPink bg-beigeLight/50 text-xs sm:text-sm text-cocoa"
            >
              <option value="Semua">Semua Merek</option>
              {ALL_BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-cocoaMuted mb-1">
              Kategori Produk
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-2xl border border-pastelPink bg-beigeLight/50 text-xs sm:text-sm text-cocoa"
            >
              <option value="Semua">Semua Kategori</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-cocoaMuted mb-1">
              Jenis Kulit
            </label>
            <select
              value={skinType}
              onChange={(e) => setSkinType(e.target.value)}
              className="w-full px-3 py-2 rounded-2xl border border-pastelPink bg-beigeLight/50 text-xs sm:text-sm text-cocoa"
            >
              <option value="Semua">Semua Jenis Kulit</option>
              {SKIN_TYPES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-cocoaMuted mb-1">
              Permasalahan Kulit
            </label>
            <select
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              className="w-full px-3 py-2 rounded-2xl border border-pastelPink bg-beigeLight/50 text-xs sm:text-sm text-cocoa"
            >
              <option value="Semua">Semua Permasalahan</option>
              {ALL_SKIN_CONCERNS.map((sc) => (
                <option key={sc} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-cocoaMuted pt-1">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-dustyRoseDark" />
            Menampilkan <strong className="text-cocoa">{filteredProducts.length}</strong> produk
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-dustyRoseDark hover:underline"
          >
            Reset Semua Filter
          </button>
        </div>
      </section>

      {/* Grid Produk */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-pastelPink p-10 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-cocoa">
            Produk tidak ditemukan
          </p>
          <p className="text-sm text-cocoaMuted">
            Coba ubah kata kunci pencarian atau reset filter untuk melihat produk
            lainnya.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-2xl bg-pastelPink text-cocoa text-sm font-semibold hover:bg-dustyRose hover:text-white transition-colors"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      )}
    </div>
  );
};
