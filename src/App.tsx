import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionsShowcase } from './components/CollectionsShowcase';
import { CatalogFilters, CatalogSection } from './components/CatalogSection';
import { SizeGuideSection } from './components/SizeGuideSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ContactSection } from './components/ContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { RugProduct, RugSize } from './data/catalog';

export default function App() {
  const [filters, setFilters] = useState<CatalogFilters>({
    collectionId: 'all',
    room: 'Tümü',
    sizeClass: 'all',
    colorFamily: 'Tümü',
    onlyCustomRunner: false,
    search: '',
  });
  const [selectedProduct, setSelectedProduct] = useState<RugProduct | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Global Cmd/Ctrl+K shortcut for instant catalog search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectCollection = (collectionId: string) => {
    setFilters((prev) => ({
      ...prev,
      collectionId,
    }));
  };

  const handleFilterBySizeClass = (sizeClass: RugSize['sizeClass']) => {
    setFilters((prev) => ({
      ...prev,
      sizeClass,
    }));
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#151412]">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main>
        <Hero onSelectCollection={handleSelectCollection} />

        <CollectionsShowcase onSelectCollection={handleSelectCollection} />

        <CatalogSection
          filters={filters}
          onChangeFilters={setFilters}
          onSelectProduct={setSelectedProduct}
        />

        <SizeGuideSection onFilterBySizeClass={handleFilterBySizeClass} />

        <CraftsmanshipSection />
      </main>

      <ContactSection />

      {/* Product Detail Overlay */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Instant Spotlight Search */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />
    </div>
  );
}

