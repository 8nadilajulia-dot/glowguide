import React from 'react';
import { Heart, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../types';
import { formatRupiah } from '../utils/ruleEngine';
import { ProductIllustration } from './Illustrations';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openProductDetail, toggleFavorite, isFavorite, getProductImage } =
    useApp();
  const fav = isFavorite(product.id);
  const customImage = getProductImage(product.id);

  return (
    <article className="group bg-white rounded-3xl border border-pastelPink/70 shadow-soft hover:shadow-card transition-all duration-300 p-4 flex flex-col justify-between">
      <div>
        {/* Header & Ilustrasi / Foto Produk */}
        <div className="relative mb-3.5">
          {customImage ? (
            <img
              src={customImage}
              alt={product.name}
              className="w-full h-32 object-cover rounded-2xl border border-pastelPink/60"
            />
          ) : (
            <ProductIllustration
              category={product.category}
              accentColor={product.accentColor}
            />
          )}
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 text-cocoa text-[11px] font-semibold shadow-sm">
            {product.brand}
          </span>
          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            aria-label={fav ? 'Hapus dari favorit' : 'Tambah ke favorit'}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
          >
            <Heart
              className={`w-4 h-4 ${
                fav ? 'text-dustyRose fill-dustyRose' : 'text-cocoaMuted'
              }`}
            />
          </button>
        </div>

        {/* Kategori */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-dustyRose">
            {product.category}
          </span>
          <span className="text-xs font-bold text-cocoa">
            {formatRupiah(product.price)}
          </span>
        </div>

        {/* Nama Produk */}
        <h3 className="font-display text-base font-semibold text-cocoa leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Kandungan Utama */}
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {product.keyIngredients.slice(0, 3).map((ing) => (
            <span
              key={ing}
              className="px-2 py-0.5 rounded-full bg-beigeLight text-cocoa text-[11px] font-medium"
            >
              {ing}
            </span>
          ))}
        </div>

        {/* Manfaat Singkat */}
        <p className="text-xs text-cocoaMuted leading-relaxed mb-3 line-clamp-2">
          {product.benefits[0]}
        </p>

        {/* Jenis Kulit */}
        <p className="text-[11px] text-cocoaMuted mb-3">
          <span className="font-semibold text-cocoa">Cocok untuk: </span>
          {product.suitableSkinTypes.slice(0, 3).join(', ')}
          {product.suitableSkinTypes.length > 3 ? ' & lainnya' : ''}
        </p>
      </div>

      {/* Tombol Lihat Detail */}
      <button
        type="button"
        onClick={() => openProductDetail(product)}
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-pastelPink hover:bg-dustyRose hover:text-white text-cocoa font-semibold text-sm transition-colors"
      >
        <Eye className="w-4 h-4" />
        <span>Lihat Detail</span>
      </button>
    </article>
  );
};
