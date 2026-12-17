import React from 'react';
import type { FaceShape, MakeupCategory, SkincareCategory } from '../types';

export const GlowGuideLogo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({
  size = 'md',
}) => {
  const iconSize = size === 'lg' ? 44 : size === 'sm' ? 28 : 34;
  const textClass =
    size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : size === 'sm'
        ? 'text-lg'
        : 'text-2xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="16" fill="#F8DCE8" />
        <circle cx="24" cy="24" r="15" fill="#FFFFFF" fillOpacity="0.85" />
        <path
          d="M24 12C25.5 18.5 29.5 22.5 36 24C29.5 25.5 25.5 29.5 24 36C22.5 29.5 18.5 25.5 12 24C18.5 22.5 22.5 18.5 24 12Z"
          fill="#D98CA8"
        />
        <circle cx="33.5" cy="14.5" r="2.2" fill="#4A353D" fillOpacity="0.7" />
      </svg>
      <span
        className={`font-display font-semibold tracking-tight text-cocoa ${textClass}`}
      >
        Glow<span className="text-dustyRose">Guide</span>
      </span>
    </div>
  );
};

export const HeroBeautyIllustration: React.FC = () => (
  <svg
    viewBox="0 0 420 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-md mx-auto drop-shadow-sm"
    aria-label="Ilustrasi produk skincare dan makeup GlowGuide"
  >
    {/* Latar bentuk organik */}
    <ellipse cx="210" cy="185" rx="170" ry="145" fill="#F5EBDD" />
    <circle cx="315" cy="105" r="65" fill="#F8DCE8" fillOpacity="0.75" />
    <circle cx="105" cy="245" r="48" fill="#FFFFFF" fillOpacity="0.7" />

    {/* Botol Serum */}
    <g transform="translate(88, 95)">
      <rect x="18" y="34" width="54" height="94" rx="18" fill="#FFFFFF" stroke="#4A353D" strokeWidth="2.5" />
      <rect x="24" y="54" width="42" height="58" rx="10" fill="#F8DCE8" />
      <rect x="33" y="16" width="24" height="18" rx="4" fill="#D98CA8" stroke="#4A353D" strokeWidth="2.5" />
      <path d="M40 16V6C40 2.5 50 2.5 50 6V16" fill="#4A353D" />
      <circle cx="45" cy="82" r="9" fill="#FFFFFF" />
      <path d="M45 76L46.8 80.2L51 82L46.8 83.8L45 88L43.2 83.8L39 82L43.2 80.2L45 76Z" fill="#D98CA8" />
    </g>

    {/* Jar Pelembap */}
    <g transform="translate(170, 185)">
      <rect x="0" y="24" width="96" height="56" rx="20" fill="#FFFFFF" stroke="#4A353D" strokeWidth="2.5" />
      <rect x="4" y="8" width="88" height="22" rx="11" fill="#D98CA8" stroke="#4A353D" strokeWidth="2.5" />
      <rect x="18" y="42" width="60" height="24" rx="8" fill="#F5EBDD" />
      <line x1="28" y1="54" x2="68" y2="54" stroke="#4A353D" strokeWidth="2" strokeLinecap="round" />
    </g>

    {/* Lipstik */}
    <g transform="translate(285, 130)">
      <rect x="8" y="52" width="34" height="68" rx="10" fill="#4A353D" />
      <rect x="12" y="34" width="26" height="22" rx="4" fill="#F5EBDD" stroke="#4A353D" strokeWidth="2" />
      <path d="M15 34V12C15 7 35 2 35 12V34H15Z" fill="#D98CA8" stroke="#4A353D" strokeWidth="2" />
    </g>

    {/* Kuas Makeup / Compact */}
    <g transform="translate(178, 62)">
      <circle cx="48" cy="48" r="40" fill="#FFFFFF" stroke="#4A353D" strokeWidth="2.5" />
      <circle cx="48" cy="48" r="28" fill="#F8DCE8" />
      <circle cx="48" cy="48" r="14" fill="#D98CA8" fillOpacity="0.65" />
    </g>

    {/* Kilau dekoratif */}
    <path d="M350 75L353 83L361 86L353 89L350 97L347 89L339 86L347 83L350 75Z" fill="#D98CA8" />
    <path d="M72 180L74 185L79 187L74 189L72 194L70 189L65 187L70 185L72 180Z" fill="#D98CA8" />
    <circle cx="348" cy="245" r="5" fill="#D98CA8" fillOpacity="0.6" />
  </svg>
);

export const FaceShapeIllustration: React.FC<{ shape: FaceShape }> = ({
  shape,
}) => {
  const pathMap: Record<FaceShape, string> = {
    Oval: 'M70 20 C96 20 112 45 112 76 C112 108 94 134 70 134 C46 134 28 108 28 76 C28 45 44 20 70 20 Z',
    Bulat: 'M70 24 C100 24 118 48 118 77 C118 107 98 130 70 130 C42 130 22 107 22 77 C22 48 40 24 70 24 Z',
    Persegi: 'M70 22 C96 22 110 34 110 56 L110 100 C110 120 96 130 70 130 C44 130 30 120 30 100 L30 56 C30 34 44 22 70 22 Z',
    Hati: 'M70 22 C98 22 114 40 112 66 C110 92 88 124 70 134 C52 124 30 92 28 66 C26 40 42 22 70 22 Z',
    Berlian: 'M70 18 C88 18 100 38 114 70 C116 76 116 82 114 88 C100 116 84 134 70 136 C56 134 40 116 26 88 C24 82 24 76 26 70 C40 38 52 18 70 18 Z',
    Panjang: 'M70 14 C94 14 104 38 104 75 C104 112 92 140 70 140 C48 140 36 112 36 75 C36 38 46 14 70 14 Z',
  };

  return (
    <svg
      viewBox="0 0 140 154"
      className="w-32 h-36 mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Ilustrasi bentuk wajah ${shape}`}
    >
      <rect width="140" height="154" rx="24" fill="#FAF5EE" />
      <path
        d={pathMap[shape]}
        fill="#F8DCE8"
        stroke="#4A353D"
        strokeWidth="2.5"
      />
      {/* Garis bantu proporsi halus */}
      <line
        x1="70"
        y1="26"
        x2="70"
        y2="128"
        stroke="#D98CA8"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <line
        x1="34"
        y1="76"
        x2="106"
        y2="76"
        stroke="#D98CA8"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Fitur wajah minimalis */}
      <path d="M48 64 Q55 60 62 64" stroke="#4A353D" strokeWidth="2" strokeLinecap="round" />
      <path d="M78 64 Q85 60 92 64" stroke="#4A353D" strokeWidth="2" strokeLinecap="round" />
      <path d="M62 104 Q70 109 78 104" stroke="#D98CA8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

export const ProductIllustration: React.FC<{
  category: SkincareCategory | MakeupCategory;
  accentColor: string;
}> = ({ category, accentColor }) => {
  const isBottle =
    category === 'Serum' ||
    category === 'Toner' ||
    category === 'Alas bedak';
  const isTube =
    category === 'Pembersih wajah' || category === 'Tabir surya';
  const isLipstick = category === 'Lipstik' || category === 'Pensil alis';

  return (
    <svg
      viewBox="0 0 120 100"
      className="w-full h-32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="120" height="100" rx="18" fill={accentColor} fillOpacity="0.45" />
      <circle cx="94" cy="24" r="14" fill="#FFFFFF" fillOpacity="0.5" />

      {isBottle && (
        <g transform="translate(42, 16)">
          <rect x="4" y="22" width="28" height="48" rx="9" fill="#FFFFFF" stroke="#4A353D" strokeWidth="2" />
          <rect x="9" y="34" width="18" height="24" rx="4" fill={accentColor} />
          <rect x="11" y="10" width="14" height="12" rx="3" fill="#D98CA8" stroke="#4A353D" strokeWidth="2" />
          <path d="M15 10V4C15 2 21 2 21 4V10" fill="#4A353D" />
        </g>
      )}

      {isTube && (
        <g transform="translate(40, 14)">
          <path
            d="M6 12 H34 L30 62 H10 L6 12 Z"
            fill="#FFFFFF"
            stroke="#4A353D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="12" y="26" width="16" height="20" rx="4" fill={accentColor} />
          <rect x="13" y="62" width="14" height="10" rx="3" fill="#D98CA8" stroke="#4A353D" strokeWidth="2" />
        </g>
      )}

      {isLipstick && (
        <g transform="translate(46, 14)">
          <rect x="4" y="36" width="20" height="36" rx="5" fill="#4A353D" />
          <rect x="6" y="24" width="16" height="14" rx="2" fill="#F5EBDD" stroke="#4A353D" strokeWidth="1.8" />
          <path d="M8 24 V9 C8 5 20 2 20 9 V24 H8 Z" fill="#D98CA8" stroke="#4A353D" strokeWidth="1.8" />
        </g>
      )}

      {!isBottle && !isTube && !isLipstick && (
        <g transform="translate(30, 22)">
          <rect x="4" y="16" width="52" height="36" rx="14" fill="#FFFFFF" stroke="#4A353D" strokeWidth="2" />
          <rect x="8" y="6" width="44" height="14" rx="7" fill="#D98CA8" stroke="#4A353D" strokeWidth="2" />
          <circle cx="30" cy="34" r="9" fill={accentColor} />
        </g>
      )}
    </svg>
  );
};
