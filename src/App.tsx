import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { BrandExperienceModal } from './components/BrandExperienceModal';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { PrivacyModal } from './components/PrivacyModal';
import { ProductModal } from './components/ProductModal';
import { LanguageProvider } from './context/LanguageContext';
import { useLanguage } from './hooks/useLanguage';
import { EspressoCultureSection } from './sections/EspressoCultureSection';
import { FinalCtaSection } from './sections/FinalCtaSection';
import { FooterSection } from './sections/FooterSection';
import { GallerySection } from './sections/GallerySection';
import { HeroSection } from './sections/HeroSection';
import { ProcessSection } from './sections/ProcessSection';
import { ProductsSection } from './sections/ProductsSection';
import { StorySection } from './sections/StorySection';

function LandingPage() {
  const { t } = useLanguage();
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedGalleryId, setSelectedGalleryId] = useState<string | null>(null);
  const [worldModalOpen, setWorldModalOpen] = useState(false);
  const [worldModalSubject, setWorldModalSubject] = useState('');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const selectedProduct = selectedProductId
    ? (t.products.items.find((item) => item.id === selectedProductId) ?? null)
    : null;

  const selectedGalleryItem = selectedGalleryId
    ? (t.gallery.items.find((item) => item.id === selectedGalleryId) ?? null)
    : null;

  const handleOpenWorldModal = (subject = '') => {
    setWorldModalSubject(subject);
    setWorldModalOpen(true);
  };

  const handleProductInterest = (productName: string, format: string, weight: string) => {
    setSelectedProductId(null);
    const details = [productName, format, weight].filter(Boolean).join(' · ');
    handleOpenWorldModal(details);
  };

  return (
    <div className="min-h-screen bg-[#20231F] text-[#F2F0E8]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#596447] focus:bg-[#20231F] focus:px-4 focus:py-2 focus:text-xs focus:tracking-[0.2em] focus:text-[#F2F0E8] focus:uppercase"
      >
        {t.a11y.skipToContent}
      </a>

      <Header onOpenWorldModal={() => handleOpenWorldModal()} />

      <main id="main-content">
        <HeroSection />
        <StorySection />
        <ProcessSection />
        <ProductsSection onSelectProductId={setSelectedProductId} />
        <EspressoCultureSection />
        <GallerySection onSelectImageId={setSelectedGalleryId} />
        <FinalCtaSection onOpenWorldModal={() => handleOpenWorldModal()} />
      </main>

      <FooterSection
        onSelectProductId={setSelectedProductId}
        onOpenWorldModal={() => handleOpenWorldModal()}
        onOpenPrivacyModal={() => setPrivacyModalOpen(true)}
      />

      {/* Editorial Interactive Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProductId(null)}
        onRequestInfo={handleProductInterest}
      />

      <BrandExperienceModal
        isOpen={worldModalOpen}
        prefilledSubject={worldModalSubject}
        onClose={() => setWorldModalOpen(false)}
      />

      <LightboxModal
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryId(null)}
      />

      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <LandingPage />
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
