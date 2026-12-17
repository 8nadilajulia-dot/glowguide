import React, { useState } from 'react';
import { ArrowRight, LogIn, Sparkles, UserPlus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isFirebaseConfigured } from '../services/firebase';
import {
  GlowGuideLogo,
  HeroBeautyIllustration,
} from '../components/Illustrations';

export const WelcomePage: React.FC = () => {
  const { startAsGuest, login, register } = useApp();
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (authMode === 'login') {
        await login(email, password);
      } else if (authMode === 'register') {
        if (!name.trim()) {
          throw new Error('Silakan masukkan nama panggilan Anda.');
        }
        if (password.length < 6) {
          throw new Error('Kata sandi minimal 6 karakter.');
        }
        await register(name.trim(), email, password);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan. Silakan coba lagi.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastelPinkLight via-white to-beige flex flex-col justify-between">
      {/* Header */}
      <header className="max-w-6xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <GlowGuideLogo size="md" />
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setError('');
            }}
            className="px-4 py-2 rounded-full text-sm font-semibold text-cocoa hover:bg-pastelPink/60 transition-colors"
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('register');
              setError('');
            }}
            className="px-4 py-2 rounded-full text-sm font-semibold bg-white border border-pastelPink text-cocoa hover:bg-pastelPink transition-colors shadow-sm"
          >
            Daftar
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl w-full mx-auto px-6 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pastelPink/80 text-cocoa text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-dustyRoseDark" />
            <span>Panduan Kecantikan Personal untuk Perempuan Indonesia</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-cocoa leading-tight">
            GlowGuide
          </h1>

          <p className="font-display italic text-xl sm:text-2xl text-dustyRoseDark">
            “Temukan Kecantikan yang Sesuai dengan Dirimu”
          </p>

          <p className="text-base text-cocoaMuted leading-relaxed max-w-xl mx-auto lg:mx-0">
            Kenali jenis kulit, pahami permasalahan kulit, dan temukan bentuk
            wajahmu melalui analisis interaktif yang mudah. Dapatkan rekomendasi
            skincare dan makeup dari merek lokal Indonesia yang tepat untukmu.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              type="button"
              onClick={startAsGuest}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-dustyRose hover:bg-dustyRoseDark text-white font-semibold text-base shadow-card transition-all hover:scale-[1.02]"
            >
              <span>Mulai</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setError('');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-pastelPink hover:bg-pastelPinkLight text-cocoa font-semibold text-base transition-colors"
            >
              <LogIn className="w-4 h-4 text-dustyRose" />
              <span>Masuk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setError('');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-beige hover:bg-pastelPink/60 text-cocoa font-semibold text-base transition-colors"
            >
              <UserPlus className="w-4 h-4 text-cocoa" />
              <span>Daftar</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <HeroBeautyIllustration />
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl w-full mx-auto px-6 py-6 text-center text-xs text-cocoaMuted">
        © 2026 GlowGuide Indonesia • Rekomendasi kosmetik personal, bukan
        diagnosis medis.
      </footer>

      {/* Modal Masuk / Daftar */}
      {authMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/40 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pastelPink space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold text-cocoa">
                  {authMode === 'login' ? 'Masuk ke GlowGuide' : 'Daftar Akun Baru'}
                </h2>
                <p className="text-xs text-cocoaMuted mt-0.5">
                  {isFirebaseConfigured
                    ? 'Terhubung dengan Firebase Authentication'
                    : 'Mode penyimpanan lokal aktif (tanpa konfigurasi Firebase)'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAuthMode(null)}
                aria-label="Tutup modal autentikasi"
                className="w-8 h-8 rounded-full bg-pastelPinkLight flex items-center justify-center text-cocoa hover:bg-pastelPink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-cocoa mb-1">
                    Nama Panggilan
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia"
                    className="w-full px-4 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/40 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-cocoa mb-1">
                  Alamat Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full px-4 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/40 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cocoa mb-1">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full px-4 py-2.5 rounded-2xl border border-pastelPink bg-pastelPinkLight/40 text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-2xl bg-dustyRose hover:bg-dustyRoseDark text-white font-semibold text-sm transition-colors disabled:opacity-60"
              >
                {loading
                  ? 'Memproses...'
                  : authMode === 'login'
                    ? 'Masuk Sekarang'
                    : 'Buat Akun'}
              </button>
            </form>

            <p className="text-center text-xs text-cocoaMuted">
              {authMode === 'login' ? (
                <>
                  Belum punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('register');
                      setError('');
                    }}
                    className="font-semibold text-dustyRoseDark hover:underline"
                  >
                    Daftar di sini
                  </button>
                </>
              ) : (
                <>
                  Sudah punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setError('');
                    }}
                    className="font-semibold text-dustyRoseDark hover:underline"
                  >
                    Masuk di sini
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
