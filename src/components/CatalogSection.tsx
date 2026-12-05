import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  Maximize2,
  RotateCcw,
  Scissors,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  COLLECTIONS,
  PRODUCTS,
  RugProduct,
  RugSize,
  formatM2,
  getSizesForProduct,
} from '../data/catalog';

export interface CatalogFilters {
  collectionId: string;
  room: string;
  sizeClass: string;
  colorFamily: string;
  onlyCustomRunner: boolean;
  search: string;
}

interface CatalogSectionProps {
  filters: CatalogFilters;
  onChangeFilters: (next: CatalogFilters) => void;
  onSelectProduct: (product: RugProduct) => void;
}

const ROOM_OPTIONS = [
  'Tümü',
  'Salon',
  'Oturma Odası',
  'Yemek Odası',
  'Yatak Odası',
  'Koridor / Yolluk',
  'Antre',
  'Çocuk Odası',
];

const SIZE_CLASS_OPTIONS: { id: string; label: string; hint: string }[] = [
  { id: 'all', label: 'Tüm Ölçüler', hint: '' },
  { id: '12m2', label: '12 m² Villa', hint: '300×400' },
  { id: '8m2', label: '8 m² Salon', hint: '240×340' },
  { id: '6m2', label: '6 m² Salon', hint: '200×290' },
  { id: '4m2', label: '4 m² Oda', hint: '160×230' },
  { id: '2-3m2', label: '2 m² Küçük', hint: '120×180' },
  { id: 'yolluk', label: 'Yolluklar', hint: '80 / 100 cm' },
  { id: 'yuvarlak', label: 'Yuvarlak', hint: 'Ø120–200' },
];

const COLOR_OPTIONS = [
  'Tümü',
  'Krem & Bej',
  'Gri & Antrasit',
  'Siyah & Gold',
  'Bordo & Kırmızı',
  'Mavi & Lacivert',
  'Çok Renkli & Özel',
];

const PAGE_SIZE = 12;

export function CatalogSection({
  filters,
  onChangeFilters,
  onSelectProduct,
}: CatalogSectionProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const hasActiveFilters =
    filters.collectionId !== 'all' ||
    filters.room !== 'Tümü' ||
    filters.sizeClass !== 'all' ||
    filters.colorFamily !== 'Tümü' ||
    filters.onlyCustomRunner ||
    filters.search.trim() !== '';

  // Reset pagination whenever filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters]);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLocaleLowerCase('tr-TR');
    const list = PRODUCTS.filter((product) => {
      if (filters.collectionId !== 'all' && product.collectionId !== filters.collectionId) {
        return false;
      }
      if (
        filters.room !== 'Tümü' &&
        !product.rooms.includes(filters.room as RugProduct['rooms'][number])
      ) {
        return false;
      }
      if (filters.sizeClass !== 'all') {
        const sizes = getSizesForProduct(product);
        if (!sizes.some((s) => s.sizeClass === (filters.sizeClass as RugSize['sizeClass']))) {
          return false;
        }
      }
      if (filters.colorFamily !== 'Tümü' && product.colorFamily !== filters.colorFamily) {
        return false;
      }
      if (filters.onlyCustomRunner && !product.specs.customRunner) {
        return false;
      }
      if (q) {
        const hay = `${product.name} ${product.code} ${product.collectionName} ${product.specs.yarn ?? ''} ${product.specs.brand ?? ''} ${product.colorFamily} ${product.tagline}`.toLocaleLowerCase('tr-TR');
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // When showing "All Collections" with no search, float featured flagship pieces first for visual variety
    if (!hasActiveFilters) {
      return [...list].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }
    return list;
  }, [filters, hasActiveFilters]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () =>
    onChangeFilters({
      collectionId: 'all',
      room: 'Tümü',
      sizeClass: 'all',
      colorFamily: 'Tümü',
      onlyCustomRunner: false,
      search: '',
    });

  return (
    <section
      id="katalog"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto border-t border-obsidian/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
            02 / Ürün Kataloğu
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-obsidian mt-3 leading-[1.03]">
            Koleksiyonları <span className="italic font-light text-stone-muted">detaylı inceleyin.</span>
          </h2>
        </div>

        {/* Inline Catalog Search */}
        <div className="w-full lg:w-96 relative">
          <Search className="w-4 h-4 text-stone-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
            placeholder="Model adı, kod (MO04, ASN05, 1954) veya seri ara..."
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white border border-obsidian/12 text-sm text-obsidian placeholder:text-stone-muted/70 focus:outline-none focus:border-bronze transition-colors"
          />
        </div>
      </div>

      {/* Filter Control Panel */}
      <div className="rounded-3xl bg-white border border-obsidian/10 p-5 sm:p-6 mb-10 shadow-[0_12px_36px_rgba(21,20,18,0.03)] space-y-5">
        {/* Row 1: Collection Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-obsidian/8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, collectionId: 'all' })}
              className={`px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                filters.collectionId === 'all'
                  ? 'bg-obsidian text-alabaster'
                  : 'bg-alabaster text-obsidian/75 hover:bg-limestone'
              }`}
            >
              Tümü ({PRODUCTS.length})
            </button>
            {COLLECTIONS.map((col) => {
              const active = filters.collectionId === col.id;
              const colCount = PRODUCTS.filter((p) => p.collectionId === col.id).length;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, collectionId: col.id })}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                    active
                      ? 'bg-obsidian text-alabaster'
                      : 'bg-alabaster text-obsidian/75 hover:bg-limestone'
                  }`}
                >
                  {col.name}{' '}
                  <span className={`font-mono text-[10px] ${active ? 'text-champagne' : 'opacity-60'}`}>
                    ({colCount})
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              onChangeFilters({ ...filters, onlyCustomRunner: !filters.onlyCustomRunner })
            }
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer shrink-0 ${
              filters.onlyCustomRunner
                ? 'bg-bronze border-bronze text-white'
                : 'bg-white border-obsidian/15 text-obsidian hover:border-bronze'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            Özel Kesim / Özel Ölçü
          </button>
        </div>

        {/* Row 2: Size (m²), Room, Color Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Size Class Pills */}
          <div className="lg:col-span-8 flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-stone-muted mr-1">
              m² Sınıfı:
            </span>
            {SIZE_CLASS_OPTIONS.map((opt) => {
              const active = filters.sizeClass === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, sizeClass: opt.id })}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer border ${
                    active
                      ? 'bg-limestone border-bronze text-obsidian font-semibold'
                      : 'bg-transparent border-obsidian/10 text-stone-muted hover:border-obsidian/30 hover:text-obsidian'
                  }`}
                >
                  <span>{opt.label}</span>
                  {opt.hint && (
                    <span className="font-mono text-[10px] opacity-65">{opt.hint}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Room & Color Selectors */}
          <div className="lg:col-span-4 flex flex-wrap sm:flex-nowrap items-center gap-2.5 lg:justify-end">
            <select
              aria-label="Kullanım Alanı"
              value={filters.room}
              onChange={(e) => onChangeFilters({ ...filters, room: e.target.value })}
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian focus:outline-none focus:border-bronze cursor-pointer"
            >
              {ROOM_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  Alan: {r}
                </option>
              ))}
            </select>

            <select
              aria-label="Renk Tonu"
              value={filters.colorFamily}
              onChange={(e) => onChangeFilters({ ...filters, colorFamily: e.target.value })}
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian focus:outline-none focus:border-bronze cursor-pointer"
            >
              {COLOR_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  Renk: {c}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs text-bronze hover:bg-bronze/10 transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Sıfırla
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-6 text-xs text-stone-muted">
        <div>
          Toplam <span className="font-mono font-semibold text-obsidian">{filteredProducts.length}</span>{' '}
          modelden <span className="font-mono font-semibold text-obsidian">{displayedProducts.length}</span>{' '}
          tanesi gösteriliyor
        </div>
        <div className="hidden sm:flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-bronze" />
          Tüm ölçü, m² ve teknik özellikler için modele tıklayın
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-obsidian/10 py-20 px-6 text-center">
          <p className="font-serif text-3xl text-obsidian">Seçili filtrelere uygun model bulunamadı</p>
          <p className="text-sm text-stone-muted mt-2">
            Filtreleri genişleterek tüm Rıdvan Halı koleksiyonlarını görüntüleyebilirsiniz.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-6 py-3 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.16em] font-medium hover:bg-bronze transition-colors cursor-pointer"
          >
            Tüm Kataloğu Göster
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {displayedProducts.map((product) => {
                const sizes = getSizesForProduct(product);
                const hasSizes = sizes.length > 0;
                const minM2 = hasSizes ? Math.min(...sizes.map((s) => s.areaM2)) : 0;
                const maxM2 = hasSizes ? Math.max(...sizes.map((s) => s.areaM2)) : 0;
                const footerSpec = hasSizes
                  ? `${sizes.length} Ebat${product.specs.density ? ` · ${product.specs.density}` : product.specs.brand ? ` · ${product.specs.brand}` : ''}`
                  : product.specs.rollInfo ?? 'Özel Ölçü & Stok Bilgisi İçin İnceleyin';

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => onSelectProduct(product)}
                    className="group bg-white rounded-3xl overflow-hidden border border-obsidian/10 hover:border-bronze/50 transition-all duration-500 hover:shadow-[0_24px_55px_rgba(21,20,18,0.09)] cursor-pointer flex flex-col"
                  >
                    {/* Image Gallery Card Top */}
                    <div className="relative aspect-3/4 overflow-hidden bg-limestone">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-obsidian/60 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                      {/* Top Left Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {product.isNew && (
                            <span className="px-2.5 py-1 rounded-full bg-obsidian/80 backdrop-blur-md text-champagne text-[10px] uppercase tracking-[0.16em] font-medium">
                              Öne Çıkan
                            </span>
                          )}
                          {product.specs.customRunner && (
                            <span className="px-2.5 py-1 rounded-full bg-white/88 backdrop-blur-md text-obsidian text-[10px] uppercase tracking-[0.12em] font-medium">
                              Yolluklu
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white">
                          {product.code}
                        </span>
                      </div>

                      {/* Bottom Image Overlay: Quick m² & Verified Spec pills */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div className="flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian/75 backdrop-blur-md border border-white/15 font-mono text-[11px] tabular-nums">
                            <Maximize2 className="w-3 h-3 text-champagne" />
                            {hasSizes ? `${formatM2(minM2)} – ${formatM2(maxM2)}` : 'Özel Ölçü / Sorunuz'}
                          </span>
                          {product.specs.pileHeightMm !== undefined && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian/75 backdrop-blur-md border border-white/15 font-mono text-[11px]">
                              <Layers className="w-3 h-3 text-champagne" />
                              {product.specs.pileHeightMm} mm
                            </span>
                          )}
                        </div>

                        <div className="w-10 h-10 rounded-full bg-white text-obsidian flex items-center justify-center shrink-0 translate-y-1 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-champagne transition-all">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-[0.2em] text-bronze font-semibold">
                            {product.collectionName}
                          </span>
                          <div className="flex items-center gap-1.5" title="Renk Paleti">
                            {product.colors.map((c) => (
                              <span
                                key={c.name}
                                className="w-3.5 h-3.5 rounded-full border border-obsidian/20"
                                style={{ backgroundColor: c.hex }}
                                title={c.name}
                              />
                            ))}
                          </div>
                        </div>

                        <h3 className="font-serif text-2xl sm:text-[1.7rem] text-obsidian mt-1.5 leading-snug group-hover:text-bronze transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-stone-muted mt-1.5 line-clamp-2 leading-relaxed">
                          {product.tagline}
                        </p>
                      </div>

                    {/* Footer Spec Summary */}
                    <div className="mt-5 pt-4 border-t border-obsidian/8 flex items-center justify-between text-[11px] text-stone-muted">
                      <span className="truncate max-w-[65%]">{footerSpec}</span>
                        <span className="font-semibold text-obsidian uppercase tracking-[0.14em] shrink-0 group-hover:text-bronze transition-colors">
                          Detayları Gör
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Pagination Controls */}
          {visibleCount < filteredProducts.length && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="px-8 py-4 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.16em] font-semibold hover:bg-bronze transition-colors cursor-pointer"
              >
                Daha Fazla Model Göster (+{Math.min(PAGE_SIZE, filteredProducts.length - visibleCount)})
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredProducts.length)}
                className="px-6 py-4 rounded-full bg-white border border-obsidian/15 text-obsidian text-xs uppercase tracking-[0.16em] font-medium hover:border-bronze transition-colors cursor-pointer"
              >
                Tümünü Listele ({filteredProducts.length})
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
