import React from 'react';
import { Palette, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  FACE_SHAPE_PROFILES,
  getMakeupColorRecommendation,
} from '../data/analysisData';
import { getRecommendedMakeup } from '../utils/ruleEngine';
import { ProductCard } from '../components/ProductCard';
import { ProductSectionTabs } from '../components/ProductSectionTabs';
import { FaceShapeIllustration } from '../components/Illustrations';
import type { FaceShape, SkinTone, Undertone } from '../types';

const FACE_SHAPES: FaceShape[] = [
  'Oval',
  'Bulat',
  'Persegi',
  'Hati',
  'Berlian',
  'Panjang',
];

const SKIN_TONES: SkinTone[] = [
  'Terang (Fair)',
  'Kuning Langsat (Light-Medium)',
  'Sawo Matang (Medium-Tan)',
  'Gelap (Deep)',
];

const UNDERTONES: Undertone[] = [
  'Sejuk (Cool)',
  'Hangat (Warm)',
  'Netral (Neutral)',
];

export const MakeupRecommendationsPage: React.FC = () => {
  const { user, updateProfileInfo } = useApp();

  const activeShape: FaceShape = user?.faceShape || 'Oval';
  const activeTone: SkinTone =
    user?.skinTone || 'Kuning Langsat (Light-Medium)';
  const activeUndertone: Undertone = user?.undertone || 'Hangat (Warm)';

  const shapeProfile = FACE_SHAPE_PROFILES[activeShape];
  const colorGuide = getMakeupColorRecommendation(activeTone, activeUndertone);
  const makeupProducts = getRecommendedMakeup(user?.skinType, activeUndertone);

  return (
    <div className="space-y-6">
      <ProductSectionTabs
        title="Rekomendasi Makeup"
        subtitle="Teknik riasan sesuai bentuk wajah serta panduan warna berdasarkan warna kulit & undertone."
      />

      {/* Pengaturan Cepat Bentuk Wajah, Warna Kulit, dan Undertone */}
      <section className="bg-white rounded-3xl border border-pastelPink p-5 shadow-soft grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-cocoa mb-1.5">
            Bentuk Wajah
          </label>
          <select
            value={activeShape}
            onChange={(e) =>
              updateProfileInfo({ faceShape: e.target.value as FaceShape })
            }
            className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/40 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
          >
            {FACE_SHAPES.map((s) => (
              <option key={s} value={s}>
                Wajah {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-cocoa mb-1.5">
            Warna Kulit (Skin Tone)
          </label>
          <select
            value={activeTone}
            onChange={(e) =>
              updateProfileInfo({ skinTone: e.target.value as SkinTone })
            }
            className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/40 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
          >
            {SKIN_TONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-cocoa mb-1.5">
            Warna Dasar Kulit (Undertone)
          </label>
          <select
            value={activeUndertone}
            onChange={(e) =>
              updateProfileInfo({ undertone: e.target.value as Undertone })
            }
            className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/40 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
          >
            {UNDERTONES.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Teknik Makeup Sesuai Bentuk Wajah */}
      <section className="bg-white rounded-3xl border border-pastelPink p-6 shadow-soft space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="shrink-0">
            <FaceShapeIllustration shape={activeShape} />
          </div>
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastelPinkLight text-xs font-semibold text-dustyRoseDark">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Teknik untuk Wajah {activeShape}</span>
            </span>
            <h2 className="font-display text-2xl font-bold text-cocoa">
              {shapeProfile.makeupGoal}
            </h2>
            <p className="text-sm text-cocoaMuted">{shapeProfile.summary}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {Object.entries(shapeProfile.techniques).map(([category, tip]) => (
            <div
              key={category}
              className="bg-beigeLight rounded-2xl p-4 border border-pastelPink/50"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-dustyRoseDark mb-1">
                {category}
              </p>
              <p className="text-sm text-cocoa leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rekomendasi Warna Berdasarkan Tone & Undertone */}
      <section className="bg-gradient-to-r from-pastelPinkLight via-white to-beigeLight rounded-3xl border border-pastelPink p-6 shadow-soft space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-dustyRoseDark" />
          <h2 className="font-display text-xl font-semibold text-cocoa">
            Rekomendasi Warna Makeup ({activeTone} • {activeUndertone})
          </h2>
        </div>

        <p className="text-sm text-cocoaMuted bg-white/80 rounded-2xl p-3.5 border border-pastelPink/60">
          <strong className="text-cocoa">Panduan Alas Bedak: </strong>
          {colorGuide.foundationHint}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-pastelPink/60">
            <p className="text-xs font-bold uppercase tracking-wider text-dustyRoseDark mb-2">
              Warna Perona Pipi
            </p>
            <div className="flex flex-wrap gap-1.5">
              {colorGuide.blushShades.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-full bg-pastelPinkLight text-xs font-medium text-cocoa"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-pastelPink/60">
            <p className="text-xs font-bold uppercase tracking-wider text-dustyRoseDark mb-2">
              Warna Lipstik
            </p>
            <div className="flex flex-wrap gap-1.5">
              {colorGuide.lipstickShades.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-full bg-pastelPinkLight text-xs font-medium text-cocoa"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-pastelPink/60">
            <p className="text-xs font-bold uppercase tracking-wider text-dustyRoseDark mb-2">
              Warna Perona Mata
            </p>
            <div className="flex flex-wrap gap-1.5">
              {colorGuide.eyeshadowShades.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-full bg-pastelPinkLight text-xs font-medium text-cocoa"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Produk Makeup Lokal Rekomendasi */}
      <section className="space-y-4">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
          Produk Makeup Lokal yang Direkomendasikan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {makeupProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
