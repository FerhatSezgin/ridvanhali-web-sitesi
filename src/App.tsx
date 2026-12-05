import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionsShowcase } from './components/CollectionsShowcase';
import { CatalogFilters, CatalogSection } from './components/CatalogSection';
import { SizeGuideSection } from './components/SizeGuideSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ContactSection } from './components/ContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PRODUCTS, RugProduct, RugSize } from './data/catalog';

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
  const [modalList, setModalList] = useState<RugProduct[]>(PRODUCTS);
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

  const handleSelectProduct = (product: RugProduct, contextList?: RugProduct[]) => {
    if (contextList && contextList.length > 0) {
      setModalList(contextList);
    } else {
      setModalList(PRODUCTS);
    }
    setSelectedProduct(product);
  };

  const currentModalIndex = selectedProduct
    ? modalList.findIndex((p) => p.id === selectedProduct.id)
    : -1;

  const handlePrevProduct = () => {
    if (currentModalIndex < 0 || modalList.length < 2) return;
    const prevIdx = (currentModalIndex - 1 + modalList.length) % modalList.length;
    setSelectedProduct(modalList[prevIdx]);
  };

  const handleNextProduct = () => {
    if (currentModalIndex < 0 || modalList.length < 2) return;
    const nextIdx = (currentModalIndex + 1) % modalList.length;
    setSelectedProduct(modalList[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-alabaster text-obsidian">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main>
        <Hero onSelectCollection={handleSelectCollection} />

        <CollectionsShowcase onSelectCollection={handleSelectCollection} />

        <CatalogSection
          filters={filters}
          onChangeFilters={setFilters}
          onSelectProduct={handleSelectProduct}
        />

        <SizeGuideSection onFilterBySizeClass={handleFilterBySizeClass} />

        <ProjectsSection />

        <CraftsmanshipSection />
      </main>

      <ContactSection />

      {/* Product Detail Overlay with Prev/Next Navigation */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onPrev={handlePrevProduct}
        onNext={handleNextProduct}
        currentIndex={currentModalIndex >= 0 ? currentModalIndex : undefined}
        totalCount={modalList.length}
      />

      {/* Instant Spotlight Search */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => handleSelectProduct(p, PRODUCTS)}
      />

      {/* Subtle Floating WhatsApp Shortcut */}
      <FloatingWhatsApp hidden={Boolean(selectedProduct) || searchOpen} />
    </div>
  );
}
