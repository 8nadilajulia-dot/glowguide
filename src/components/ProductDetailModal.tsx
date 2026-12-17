import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Heart,
  Link as LinkIcon,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../utils/ruleEngine';
import { ProductIllustration } from './Illustrations';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    closeProductDetail,
    toggleFavorite,
    isFavorite,
    getProductImage,
    setProductImage,
    resetProductImage,
  } = useApp();

  const [showPhotoMenu, setShowPhotoMenu] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [photoMessage, setPhotoMessage] = useState('');

  useEffect(() => {
    setShowPhotoMenu(false);
    setUrlInput('');
    setPhotoMessage('');
  }, [selectedProduct?.id]);

  if (!selectedProduct) return null;

  const fav = isFavorite(selectedProduct.id);
  const customImage = getProductImage(selectedProduct.id);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setPhotoMessage('Ukuran foto maksimal 2 MB agar tersimpan dengan baik.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProductImage(selectedProduct.id, reader.result);
        setPhotoMessage('Foto produk berhasil diperbarui!');
        setShowPhotoMenu(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setProductImage(selectedProduct.id, trimmed);
    setUrlInput('');
    setPhotoMessage('Foto produk dari tautan berhasil disimpan!');
    setShowPhotoMenu(false);
  };

  const handleResetPhoto = () => {
    resetProductImage(selectedProduct.id);
    setPhotoMessage('Foto dikembalikan ke ilustrasi bawaan.');
    setShowPhotoMenu(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/40 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-pastelPink overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 bg-pastelPinkLight border-b border-pastelPink">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-dustyRose">
              {selectedProduct.brand} • {selectedProduct.category}
            </span>
            <h2
              id="product-detail-title"
              className="font-display text-xl font-semibold text-cocoa"
            >
              Detail Produk
            </h2>
          </div>
          <button
            type="button"
            onClick={closeProductDetail}
            aria-label="Tutup detail produk"
            className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-cocoa hover:bg-pastelPink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 items-start">
            <div className="sm:col-span-2 space-y-2.5">
              {customImage ? (
                <img
                  src={customImage}
                  alt={selectedProduct.name}
                  className="w-full h-36 object-cover rounded-2xl border border-pastelPink"
                />
              ) : (
                <ProductIllustration
                  category={selectedProduct.category}
                  accentColor={selectedProduct.accentColor}
                />
              )}

              <button
                type="button"
                onClick={() => {
                  setShowPhotoMenu((v) => !v);
                  setPhotoMessage('');
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-2xl bg-pastelPinkLight border border-pastelPink text-xs font-semibold text-cocoa hover:bg-pastelPink transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-dustyRoseDark" />
                <span>
                  {showPhotoMenu ? 'Tutup Menu Foto' : 'Ubah Foto Produk'}
                </span>
              </button>

              {photoMessage && (
                <p className="text-[11px] text-center font-medium text-dustyRoseDark">
                  {photoMessage}
                </p>
              )}
            </div>

            <div className="sm:col-span-3 space-y-2.5">
              <span className="inline-block px-3 py-1 rounded-full bg-beige text-cocoa text-xs font-semibold">
                Merek Lokal: {selectedProduct.brand}
              </span>
              <h3 className="font-display text-2xl font-semibold text-cocoa leading-snug">
                {selectedProduct.name}
              </h3>
              <p className="text-xl font-bold text-dustyRoseDark">
                {formatRupiah(selectedProduct.price)}
              </p>
              <p className="text-sm text-cocoaMuted leading-relaxed">
                {selectedProduct.description}
              </p>
            </div>
          </div>

          {/* Menu Ubah Foto Skincare / Makeup */}
          {showPhotoMenu && (
            <div className="bg-pastelPinkLight/70 border border-pastelPink rounded-2xl p-4 space-y-3">
              <p className="text-xs font-bold text-cocoa uppercase tracking-wider">
                Menu Ubah Foto Produk
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white border border-pastelPink text-xs font-semibold text-cocoa hover:bg-beigeLight transition-colors">
                  <Upload className="w-4 h-4 text-dustyRoseDark" />
                  <span>Unggah Foto dari Perangkat</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {customImage && (
                  <button
                    type="button"
                    onClick={handleResetPhoto}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-2xl bg-white border border-pastelPink text-xs font-semibold text-cocoaMuted hover:text-cocoa"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Ilustrasi</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveUrl} className="flex gap-2">
                <div className="relative flex-1">
                  <LinkIcon className="w-3.5 h-3.5 text-cocoaMuted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Atau tempel tautan URL gambar (https://...)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-pastelPink bg-white text-xs text-cocoa focus:outline-none focus:ring-2 focus:ring-dustyRose"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-dustyRose hover:bg-dustyRoseDark text-white text-xs font-semibold shrink-0"
                >
                  Simpan URL
                </button>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-beigeLight rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-cocoa mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-dustyRose" />
                Kandungan Utama
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProduct.keyIngredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-2.5 py-1 rounded-full bg-white text-cocoa text-xs font-medium border border-pastelPink"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-pastelPinkLight rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-cocoa mb-2">
                Jenis Kulit yang Sesuai
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProduct.suitableSkinTypes.map((st) => (
                  <span
                    key={st}
                    className="px-2.5 py-1 rounded-full bg-white text-cocoa text-xs font-medium border border-pastelPink"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-cocoa">Manfaat Produk</h4>
            <ul className="space-y-1.5">
              {selectedProduct.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 text-sm text-cocoaMuted"
                >
                  <CheckCircle2 className="w-4 h-4 text-dustyRose shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-beigeLight/80 rounded-2xl p-4">
            <h4 className="text-sm font-semibold text-cocoa mb-1">
              Cara Penggunaan
            </h4>
            <p className="text-sm text-cocoaMuted leading-relaxed">
              {selectedProduct.usage}
            </p>
          </div>

          {selectedProduct.warning && (
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Peringatan Penggunaan: </span>
                {selectedProduct.warning}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => toggleFavorite(selectedProduct.id)}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl font-semibold text-sm transition-colors ${
                fav
                  ? 'bg-dustyRose text-white'
                  : 'bg-pastelPink text-cocoa hover:bg-dustyRose hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${fav ? 'fill-white' : ''}`} />
              <span>
                {fav ? 'Tersimpan di Favorit' : 'Tambah ke Favorit'}
              </span>
            </button>
            <button
              type="button"
              onClick={closeProductDetail}
              className="py-3 px-6 rounded-2xl border border-pastelPink text-cocoa font-medium text-sm hover:bg-beigeLight transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
