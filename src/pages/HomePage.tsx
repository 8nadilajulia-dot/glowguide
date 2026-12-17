import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Droplets,
  HeartHandshake,
  Palette,
  Search,
  Smile,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BEAUTY_ARTICLES } from '../data/analysisData';
import { getRecommendedSkincare } from '../utils/ruleEngine';
import { ProductCard } from '../components/ProductCard';
import type { BeautyArticle, PageId } from '../types';

export const HomePage: React.FC = () => {
  const { user, navigate } = useApp();
  const [activeArticle, setActiveArticle] = useState<BeautyArticle | null>(null);

  const recommendedProducts = getRecommendedSkincare(
    user?.skinType,
    user?.skinConcerns
  ).slice(0, 3);

  const quickMenus: {
    title: string;
    desc: string;
    page: PageId;
    icon: React.ReactNode;
    bg: string;
  }[] = [
    {
      title: 'Analisis Jenis Kulit',
      desc: 'Kuesioner 5 langkah untuk mengetahui jenis kulitmu.',
      page: 'analisis-kulit',
      icon: <Droplets className="w-5 h-5 text-dustyRoseDark" />,
      bg: 'bg-pastelPinkLight',
    },
    {
      title: 'Permasalahan Kulit',
      desc: 'Pilih keluhan kulit untuk cek kandungan yang tepat.',
      page: 'permasalahan-kulit',
      icon: <HeartHandshake className="w-5 h-5 text-dustyRoseDark" />,
      bg: 'bg-beigeLight',
    },
    {
      title: 'Analisis Bentuk Wajah',
      desc: 'Temukan bentuk wajah & teknik makeup yang sesuai.',
      page: 'bentuk-wajah',
      icon: <Smile className="w-5 h-5 text-dustyRoseDark" />,
      bg: 'bg-pastelPinkLight',
    },
    {
      title: 'Rekomendasi Skincare',
      desc: 'Rutinitas pagi & malam dengan produk lokal pilihan.',
      page: 'rekomendasi-skincare',
      icon: <Sun className="w-5 h-5 text-dustyRoseDark" />,
      bg: 'bg-beigeLight',
    },
    {
      title: 'Rekomendasi Makeup',
      desc: 'Teknik & warna riasan sesuai bentuk wajah & undertone.',
      page: 'rekomendasi-makeup',
      icon: <Palette className="w-5 h-5 text-dustyRoseDark" />,
      bg: 'bg-pastelPinkLight',
    },
    {
      title: 'Katalog Produk',
      desc: 'Cari dan filter produk kecantikan lokal Indonesia.',
      page: 'katalog',
      icon: <Search className="w-5 h-5 text-dustyRoseDark" />,
      bg: 'bg-beigeLight',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Sapaan & Ringkasan Profil Kecantikan */}
      <section className="bg-gradient-to-r from-pastelPink/80 via-pastelPinkLight to-beige rounded-3xl p-6 sm:p-8 border border-pastelPink shadow-soft">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-xs font-semibold text-dustyRoseDark">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Beranda GlowGuide</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa">
              Halo, {user?.name || 'Sahabat Glow'}!
            </h1>
            <p className="text-sm sm:text-base text-cocoaMuted">
              Siap merawat kulit dan tampil percaya diri hari ini? Berikut
              ringkasan profil kecantikanmu.
            </p>
          </div>

          {/* Kartu Ringkasan Profil */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/90 rounded-2xl p-4 border border-pastelPink/60">
            <div>
              <p className="text-[11px] text-cocoaMuted font-medium">
                Jenis Kulit
              </p>
              <p className="text-sm font-semibold text-cocoa mt-0.5">
                {user?.skinType || 'Belum dianalisis'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-cocoaMuted font-medium">
                Bentuk Wajah
              </p>
              <p className="text-sm font-semibold text-cocoa mt-0.5">
                {user?.faceShape || 'Belum dianalisis'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-cocoaMuted font-medium">
                Permasalahan
              </p>
              <p className="text-sm font-semibold text-cocoa mt-0.5">
                {user?.skinConcerns && user.skinConcerns.length > 0
                  ? `${user.skinConcerns.length} dipilih`
                  : 'Belum dipilih'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-cocoaMuted font-medium">
                Undertone
              </p>
              <p className="text-sm font-semibold text-cocoa mt-0.5">
                {user?.undertone || 'Belum diatur'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Utama */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
            Menu Fitur Kecantikan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickMenus.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => navigate(item.page)}
              className="group text-left bg-white rounded-3xl p-5 border border-pastelPink/70 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all flex items-start gap-4"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}
              >
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-display text-base font-semibold text-cocoa group-hover:text-dustyRoseDark transition-colors flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-xs text-cocoaMuted mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Produk Kecantikan Pilihan */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
              Produk Kecantikan Pilihan
            </h2>
            <p className="text-xs sm:text-sm text-cocoaMuted">
              {user?.skinType
                ? `Disesuaikan untuk ${user.skinType} Anda`
                : 'Rekomendasi produk lokal populer untuk memulai perawatan'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('katalog')}
            className="text-sm font-semibold text-dustyRoseDark hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>Lihat Katalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Artikel & Tips Kecantikan */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-dustyRoseDark" />
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
            Artikel & Tips Kecantikan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BEAUTY_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-3xl p-5 border border-pastelPink/70 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-pastelPinkLight text-dustyRoseDark">
                    {article.category}
                  </span>
                  <span className="text-cocoaMuted">{article.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-cocoa leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs text-cocoaMuted leading-relaxed">
                  {article.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-dustyRoseDark hover:underline"
              >
                <span>Baca Tips Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Modal Artikel */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/40 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-pastelPink shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-dustyRoseDark">
                  {activeArticle.category} • {activeArticle.readTime}
                </span>
                <h3 className="font-display text-xl font-semibold text-cocoa mt-1">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="w-8 h-8 rounded-full bg-pastelPinkLight flex items-center justify-center text-cocoa"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-cocoaMuted leading-relaxed">
              {activeArticle.summary}
            </p>
            <ul className="space-y-2 bg-beigeLight rounded-2xl p-4">
              {activeArticle.tips.map((tip) => (
                <li key={tip} className="text-sm text-cocoa flex gap-2">
                  <span className="text-dustyRoseDark font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="w-full py-2.5 rounded-2xl bg-pastelPink text-cocoa font-semibold text-sm hover:bg-dustyRose hover:text-white transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
