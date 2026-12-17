import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ALL_SKIN_CONCERNS,
  SKIN_CONCERN_DETAILS,
} from '../data/analysisData';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import type { SkinConcern } from '../types';

export const SkinConcernsPage: React.FC = () => {
  const { user, navigate, updateSkinConcernsResult } = useApp();
  const [selected, setSelected] = useState<SkinConcern[]>(
    user?.skinConcerns || []
  );
  const [saved, setSaved] = useState<boolean>(
    (user?.skinConcerns?.length || 0) > 0
  );

  const toggleConcern = (concern: SkinConcern) => {
    setSaved(false);
    setSelected((prev) =>
      prev.includes(concern)
        ? prev.filter((item) => item !== concern)
        : [...prev, concern]
    );
  };

  const handleAnalyze = () => {
    updateSkinConcernsResult(selected);
    setSaved(true);
  };

  const matchingProducts = PRODUCTS.filter(
    (p) =>
      p.type === 'skincare' &&
      p.targetConcerns.some((c) => selected.includes(c))
  );

  return (
    <div className="space-y-6">
      {/* Sub-navigasi Analisis Kulit */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa">
            Analisis Permasalahan Kulit
          </h1>
          <p className="text-sm text-cocoaMuted">
            Pilih satu atau lebih permasalahan kulit yang sedang kamu alami.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-full bg-white border border-pastelPink">
          <button
            type="button"
            onClick={() => navigate('analisis-kulit')}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-cocoaMuted hover:text-cocoa"
          >
            Jenis Kulit
          </button>
          <button
            type="button"
            onClick={() => navigate('permasalahan-kulit')}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-pastelPink text-cocoa"
          >
            Permasalahan Kulit
          </button>
        </div>
      </div>

      {/* Pilihan Permasalahan Kulit */}
      <section className="bg-white rounded-3xl border border-pastelPink p-6 shadow-soft space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-display text-lg font-semibold text-cocoa flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-dustyRoseDark" />
            <span>Pilih Permasalahan Kulit Anda (Bisa Lebih dari Satu)</span>
          </h2>
          <span className="text-xs font-semibold text-dustyRoseDark">
            {selected.length} dipilih
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_SKIN_CONCERNS.map((concern) => {
            const active = selected.includes(concern);
            return (
              <button
                key={concern}
                type="button"
                onClick={() => toggleConcern(concern)}
                className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start justify-between gap-3 ${
                  active
                    ? 'border-dustyRose bg-pastelPinkLight text-cocoa shadow-sm'
                    : 'border-pastelPink/60 bg-white hover:bg-beigeLight/60 text-cocoa'
                }`}
              >
                <div>
                  <p className="font-semibold text-sm">{concern}</p>
                  <p className="text-xs text-cocoaMuted mt-1 line-clamp-2">
                    {SKIN_CONCERN_DETAILS[concern].shortDesc}
                  </p>
                </div>
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    active ? 'text-dustyRoseDark' : 'text-pastelPink'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setSelected([]);
              setSaved(false);
            }}
            className="text-xs font-semibold text-cocoaMuted hover:text-cocoa"
          >
            Reset Pilihan
          </button>

          <button
            type="button"
            disabled={selected.length === 0}
            onClick={handleAnalyze}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-dustyRose hover:bg-dustyRoseDark text-white font-semibold text-sm disabled:opacity-40 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Tampilkan Rekomendasi Perawatan</span>
          </button>
        </div>
      </section>

      {/* Hasil & Penjelasan */}
      {saved && selected.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selected.map((concern) => {
              const info = SKIN_CONCERN_DETAILS[concern];
              return (
                <div
                  key={concern}
                  className="bg-white rounded-3xl border border-pastelPink/80 p-5 shadow-soft space-y-3"
                >
                  <h3 className="font-display text-xl font-semibold text-cocoa">
                    {info.concern}
                  </h3>
                  <p className="text-sm text-cocoaMuted leading-relaxed">
                    {info.shortDesc}
                  </p>

                  <div>
                    <p className="text-xs font-semibold text-cocoa mb-1.5">
                      Kandungan Skincare yang Dapat Dipertimbangkan:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {info.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="px-2.5 py-1 rounded-full bg-pastelPinkLight text-cocoa text-xs font-medium border border-pastelPink"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-beigeLight rounded-2xl p-3.5">
                    <p className="text-xs font-semibold text-cocoa mb-0.5">
                      Cara Penggunaan yang Tepat:
                    </p>
                    <p className="text-xs text-cocoaMuted leading-relaxed">
                      {info.usageTips}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Rekomendasi Produk Lokal */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
              Rekomendasi Produk Lokal yang Sesuai
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {matchingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* Disclaimer Medis */}
          <div className="flex items-start gap-3 bg-beige border border-pastelPink rounded-2xl p-4 text-xs sm:text-sm text-cocoa">
            <AlertCircle className="w-5 h-5 text-dustyRoseDark shrink-0 mt-0.5" />
            <p>
              <strong>Catatan Penting:</strong> Hasil analisis pada aplikasi
              GlowGuide merupakan <strong>rekomendasi kosmetik</strong> untuk
              perawatan harian dan <strong>bukan diagnosis medis</strong>. Jika
              kamu mengalami keluhan kulit yang berat atau berkepanjangan,
              sebaiknya konsultasikan dengan dokter kulit.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
