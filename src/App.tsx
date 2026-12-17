import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WelcomePage } from './pages/WelcomePage';
import { HomePage } from './pages/HomePage';
import { SkinAnalysisPage } from './pages/SkinAnalysisPage';
import { SkinConcernsPage } from './pages/SkinConcernsPage';
import { FaceShapePage } from './pages/FaceShapePage';
import { SkincareRecommendationsPage } from './pages/SkincareRecommendationsPage';
import { MakeupRecommendationsPage } from './pages/MakeupRecommendationsPage';
import { CatalogPage } from './pages/CatalogPage';
import { ProfilePage } from './pages/ProfilePage';

const AppShell: React.FC = () => {
  const { currentPage } = useApp();

  if (currentPage === 'welcome') {
    return <WelcomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-pastelPinkLight pb-20 md:pb-8">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {currentPage === 'beranda' && <HomePage />}
        {currentPage === 'analisis-kulit' && <SkinAnalysisPage />}
        {currentPage === 'permasalahan-kulit' && <SkinConcernsPage />}
        {currentPage === 'bentuk-wajah' && <FaceShapePage />}
        {currentPage === 'rekomendasi-skincare' && (
          <SkincareRecommendationsPage />
        )}
        {currentPage === 'rekomendasi-makeup' && <MakeupRecommendationsPage />}
        {currentPage === 'katalog' && <CatalogPage />}
        {currentPage === 'profil' && <ProfilePage />}
      </main>
      <footer className="max-w-6xl w-full mx-auto px-6 py-6 text-center text-xs text-cocoaMuted border-t border-pastelPink/60">
        GlowGuide • Panduan Skincare & Makeup Personal • Rekomendasi kosmetik,
        bukan diagnosis medis.
      </footer>
      <ProductDetailModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
