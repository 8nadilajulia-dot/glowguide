import React, { useState } from 'react';
import {
  Check,
  Edit3,
  Heart,
  History,
  LogOut,
  RotateCcw,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import type { FaceShape, SkinTone, SkinType, Undertone } from '../types';

const SKIN_TYPES: SkinType[] = [
  'Kulit Berminyak',
  'Kulit Kering',
  'Kulit Kombinasi',
  'Kulit Normal',
  'Kulit Sensitif',
];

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

export const ProfilePage: React.FC = () => {
  const { user, navigate, updateProfileInfo, logout } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || 'Sahabat Glow');
  const [skinType, setSkinType] = useState<SkinType | ''>(
    user?.skinType || ''
  );
  const [faceShape, setFaceShape] = useState<FaceShape | ''>(
    user?.faceShape || ''
  );
  const [skinTone, setSkinTone] = useState<SkinTone>(
    user?.skinTone || 'Kuning Langsat (Light-Medium)'
  );
  const [undertone, setUndertone] = useState<Undertone>(
    user?.undertone || 'Hangat (Warm)'
  );

  const favoriteProducts = PRODUCTS.filter((p) =>
    user?.favorites.includes(p.id)
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileInfo({
      name: name.trim() || 'Sahabat Glow',
      skinType: skinType || undefined,
      faceShape: faceShape || undefined,
      skinTone,
      undertone,
    });
    setEditing(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Profil */}
      <section className="bg-white rounded-3xl border border-pastelPink p-6 sm:p-8 shadow-soft space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-pastelPink flex items-center justify-center text-cocoa shrink-0">
              <UserIcon className="w-8 h-8 text-dustyRoseDark" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa">
                {user?.name || 'Sahabat Glow'}
              </h1>
              <p className="text-xs sm:text-sm text-cocoaMuted">
                {user?.isGuest ? 'Mode Tamu (Tersimpan di perangkat)' : user?.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-pastelPinkLight border border-pastelPink text-sm font-semibold text-cocoa hover:bg-pastelPink"
            >
              <Edit3 className="w-4 h-4" />
              <span>{editing ? 'Batal Edit' : 'Ubah Profil'}</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border border-pastelPink text-sm font-semibold text-cocoaMuted hover:text-cocoa hover:bg-beigeLight"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {editing ? (
          <form
            onSubmit={handleSave}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-pastelPink/60"
          >
            <div>
              <label className="block text-xs font-semibold text-cocoa mb-1">
                Nama Pengguna
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/30 text-sm text-cocoa"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-cocoa mb-1">
                Jenis Kulit
              </label>
              <select
                value={skinType}
                onChange={(e) => setSkinType(e.target.value as SkinType | '')}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/30 text-sm text-cocoa"
              >
                <option value="">Belum dianalisis</option>
                {SKIN_TYPES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-cocoa mb-1">
                Bentuk Wajah
              </label>
              <select
                value={faceShape}
                onChange={(e) => setFaceShape(e.target.value as FaceShape | '')}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/30 text-sm text-cocoa"
              >
                <option value="">Belum dianalisis</option>
                {FACE_SHAPES.map((fs) => (
                  <option key={fs} value={fs}>
                    {fs}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-cocoa mb-1">
                Warna Kulit
              </label>
              <select
                value={skinTone}
                onChange={(e) => setSkinTone(e.target.value as SkinTone)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/30 text-sm text-cocoa"
              >
                {SKIN_TONES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-cocoa mb-1">
                Undertone
              </label>
              <select
                value={undertone}
                onChange={(e) => setUndertone(e.target.value as Undertone)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/30 text-sm text-cocoa"
              >
                {UNDERTONES.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-dustyRose hover:bg-dustyRoseDark text-white text-sm font-semibold"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
            <div className="bg-pastelPinkLight rounded-2xl p-4">
              <p className="text-[11px] text-cocoaMuted font-medium">
                Jenis Kulit
              </p>
              <p className="text-sm font-semibold text-cocoa mt-1">
                {user?.skinType || 'Belum dianalisis'}
              </p>
            </div>
            <div className="bg-beigeLight rounded-2xl p-4">
              <p className="text-[11px] text-cocoaMuted font-medium">
                Permasalahan Kulit
              </p>
              <p className="text-sm font-semibold text-cocoa mt-1">
                {user?.skinConcerns && user.skinConcerns.length > 0
                  ? user.skinConcerns.join(', ')
                  : 'Belum dipilih'}
              </p>
            </div>
            <div className="bg-pastelPinkLight rounded-2xl p-4">
              <p className="text-[11px] text-cocoaMuted font-medium">
                Bentuk Wajah
              </p>
              <p className="text-sm font-semibold text-cocoa mt-1">
                {user?.faceShape || 'Belum dianalisis'}
              </p>
            </div>
            <div className="bg-beigeLight rounded-2xl p-4">
              <p className="text-[11px] text-cocoaMuted font-medium">
                Warna Kulit
              </p>
              <p className="text-sm font-semibold text-cocoa mt-1">
                {user?.skinTone || 'Kuning Langsat (Light-Medium)'}
              </p>
            </div>
            <div className="bg-pastelPinkLight rounded-2xl p-4">
              <p className="text-[11px] text-cocoaMuted font-medium">
                Undertone
              </p>
              <p className="text-sm font-semibold text-cocoa mt-1">
                {user?.undertone || 'Hangat (Warm)'}
              </p>
            </div>
          </div>
        )}

        {/* Tombol Ulangi Analisis */}
        <div className="flex flex-wrap gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => navigate('analisis-kulit')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white border border-pastelPink text-xs font-semibold text-cocoa hover:bg-pastelPinkLight"
          >
            <RotateCcw className="w-3.5 h-3.5 text-dustyRoseDark" />
            <span>Ulangi Analisis Jenis Kulit</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('permasalahan-kulit')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white border border-pastelPink text-xs font-semibold text-cocoa hover:bg-pastelPinkLight"
          >
            <RotateCcw className="w-3.5 h-3.5 text-dustyRoseDark" />
            <span>Ubah Permasalahan Kulit</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('bentuk-wajah')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white border border-pastelPink text-xs font-semibold text-cocoa hover:bg-pastelPinkLight"
          >
            <RotateCcw className="w-3.5 h-3.5 text-dustyRoseDark" />
            <span>Ulangi Analisis Bentuk Wajah</span>
          </button>
        </div>
      </section>

      {/* Daftar Produk Favorit */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa flex items-center gap-2">
            <Heart className="w-5 h-5 text-dustyRose fill-dustyRose" />
            <span>Produk Favorit ({favoriteProducts.length})</span>
          </h2>
          <button
            type="button"
            onClick={() => navigate('katalog')}
            className="text-sm font-semibold text-dustyRoseDark hover:underline"
          >
            Jelajahi Produk
          </button>
        </div>

        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-pastelPink p-8 text-center space-y-2">
            <p className="font-display text-lg font-semibold text-cocoa">
              Belum ada produk favorit
            </p>
            <p className="text-sm text-cocoaMuted">
              Tekan ikon hati pada produk skincare atau makeup untuk menyimpannya
              di sini.
            </p>
          </div>
        )}
      </section>

      {/* Riwayat Analisis */}
      <section className="bg-white rounded-3xl border border-pastelPink p-6 shadow-soft space-y-4">
        <h2 className="font-display text-xl font-semibold text-cocoa flex items-center gap-2">
          <History className="w-5 h-5 text-dustyRoseDark" />
          <span>Riwayat Analisis</span>
        </h2>

        {user?.history && user.history.length > 0 ? (
          <div className="space-y-2.5">
            {user.history.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl bg-beigeLight/70 border border-pastelPink/40"
              >
                <div>
                  <span className="text-xs font-bold text-dustyRoseDark uppercase">
                    {item.category}
                  </span>
                  <p className="text-sm text-cocoa font-medium">
                    {item.summary}
                  </p>
                </div>
                <span className="text-xs text-cocoaMuted shrink-0">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-cocoaMuted">
            Belum ada riwayat analisis. Mulailah dengan menganalisis jenis kulit
            atau bentuk wajahmu!
          </p>
        )}
      </section>
    </div>
  );
};
