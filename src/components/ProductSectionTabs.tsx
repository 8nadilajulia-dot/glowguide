import React from 'react';
import { useApp } from '../context/AppContext';
import type { PageId } from '../types';

export const ProductSectionTabs: React.FC<{
  title: string;
  subtitle: string;
}> = ({ title, subtitle }) => {
  const { currentPage, navigate } = useApp();

  const tabs: { id: PageId; label: string }[] = [
    { id: 'rekomendasi-skincare', label: 'Rekomendasi Skincare' },
    { id: 'rekomendasi-makeup', label: 'Rekomendasi Makeup' },
    { id: 'katalog', label: 'Katalog Produk' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa">
          {title}
        </h1>
        <p className="text-sm text-cocoaMuted">{subtitle}</p>
      </div>

      <div className="inline-flex flex-wrap p-1 rounded-full bg-white border border-pastelPink gap-1">
        {tabs.map((tab) => {
          const active = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                active
                  ? 'bg-pastelPink text-cocoa'
                  : 'text-cocoaMuted hover:text-cocoa'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
