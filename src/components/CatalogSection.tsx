import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Maximize2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  COLLECTIONS,
  PRODUCTS,
  RugProduct,
  RugSize,
  formatM2,
  getSizesForProduct,
} from '../data/catalog';

export type SimpleCategoryId =
  | 'all'
  | 'modern-salon'
  | 'klasik-etnik'
  | 'kaymaz-yuvarlak'
  | 'ozel-kesim'
  | 'pelus-post';

export interface CatalogFilters {
  categoryId: SimpleCategoryId;
  collectionId: string;
  room: string;
  sizeClass: string;
  colorFamily: string;
  search: string;
}

interface CatalogSectionProps {
  filters: CatalogFilters;
  onChangeFilters: (next: CatalogFilters) => void;
  onSelectProduct: (product: RugProduct, contextList: RugProduct[]) => void;
}

const SIMPLE_CATEGORIES: {
  id: SimpleCategoryId;
  label: string;
  collectionIds?: string[];
}[] = [
  { id: 'all', label: 'Tüm Modeller' },
  {
    id: 'modern-salon',
    label: 'Modern & Salon',
    collectionIds: ['monarch', 'asena', 'bianca', 'nazenin', 'novella-isil', 'tugra-klasik'],
  },
  {
    id: 'klasik-etnik',
    label: 'Klasik & Etnik',
    collectionIds: ['oyku', 'anadolu'],
  },
  {
    id: 'kaymaz-yuvarlak',
    label: 'Kaymaz & Yuvarlak',
    collectionIds: ['enzo', 'matrix'],
  },
  {
    id: 'ozel-kesim',
    label: 'Özel Kesim & Yolluk',
    collectionIds: ['ozel-kesim'],
  },
  {
    id: 'pelus-post',
    label: 'Peluş & Tavşan Postu',
    collectionIds: ['pelus-post'],
  },
];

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

const SIZE_CLASS_OPTIONS: { id: string; label: string }[] = [
  { id: 'all', label: 'Tüm Ölçüler' },
  { id: '12m2', label: '12 m² (300×400)' },
  { id: '8m2', label: '8 m² (240×340)' },
  { id: '6m2', label: '6 m² (200×290)' },
  { id: '4m2', label: '4 m² (160×230)' },
  { id: '2-3m2', label: '2 m² (120×180)' },
  { id: 'yolluk', label: 'Yolluk (80 / 100 cm)' },
  { id: 'yuvarlak', label: 'Yuvarlak Halı' },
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
  const [filtersOpen, setFiltersOpen] = useState(false);

  const secondaryFilterCount =
    (filters.collectionId !== 'all' ? 1 : 0) +
    (filters.room !== 'Tümü' ? 1 : 0) +
    (filters.sizeClass !== 'all' ? 1 : 0) +
    (filters.colorFamily !== 'Tümü' ? 1 : 0);

  const hasActiveFilters =
    filters.categoryId !== 'all' || secondaryFilterCount > 0 || filters.search.trim() !== '';

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters]);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLocaleLowerCase('tr-TR');
    const selectedCategory = SIMPLE_CATEGORIES.find((c) => c.id === filters.categoryId);

    const list = PRODUCTS.filter((product) => {
      if (
        selectedCategory?.collectionIds &&
        !selectedCategory.collectionIds.includes(product.collectionId)
      ) {
        return false;
      }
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
      if (q) {
        const hay = `${product.name} ${product.code} ${product.collectionName} ${product.specs.yarn ?? ''} ${product.specs.brand ?? ''} ${product.colorFamily} ${product.tagline}`.toLocaleLowerCase('tr-TR');
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!hasActiveFilters) {
      return [...list].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }
    return list;
  }, [filters, hasActiveFilters]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () =>
    onChangeFilters({
      categoryId: 'all',
      collectionId: 'all',
      room: 'Tümü',
      sizeClass: 'all',
      colorFamily: 'Tümü',
      search: '',
    });

  const activeSizeLabel = SIZE_CLASS_OPTIONS.find((s) => s.id === filters.sizeClass)?.label;
  const activeCollectionLabel = COLLECTIONS.find((c) => c.id === filters.collectionId)?.name;

  return (
    <section
      id="katalog"
      className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto border-t border-obsidian/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div>
          <span className="text-[11px] uppercase tracking-[0.24em] text-bronze font-semibold">
            Halı Kataloğu
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-obsidian mt-2 leading-[1.08]">
            Modelleri <span className="italic font-light text-stone-muted">kolayca inceleyin.</span>
          </h2>
        </div>

        {/* Clean Search + Single Filter Toggle */}
        <div className="flex items-center gap-2.5 w-full lg:w-auto">
          <div className="flex-1 lg:w-72 relative">
            <Search className="w-4 h-4 text-stone-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
              placeholder="Model, kod veya renk ara..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-obsidian/12 text-sm text-obsidian placeholder:text-stone-muted/70 focus:outline-none focus:border-bronze transition-colors"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, search: '' })}
                aria-label="Aramayı Temizle"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-muted hover:text-obsidian cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] border transition-all cursor-pointer shrink-0 ${
              filtersOpen || secondaryFilterCount > 0
                ? 'bg-obsidian border-obsidian text-alabaster'
                : 'bg-white border-obsidian/15 text-obsidian hover:border-bronze'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filtrele</span>
            {secondaryFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-champagne text-obsidian font-mono text-[10px] flex items-center justify-center">
                {secondaryFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 6 Simple, Clear Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {SIMPLE_CATEGORIES.map((cat) => {
          const active = filters.categoryId === cat.id;
          const count = cat.collectionIds
            ? PRODUCTS.filter((p) => cat.collectionIds!.includes(p.collectionId)).length
            : PRODUCTS.length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                onChangeFilters({
                  ...filters,
                  categoryId: cat.id,
                  collectionId: 'all',
                })
              }
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-obsidian text-alabaster'
                  : 'bg-white border border-obsidian/10 text-obsidian/80 hover:border-bronze'
              }`}
            >
              {cat.label}{' '}
              <span className={`font-mono text-[10px] ${active ? 'text-champagne' : 'opacity-55'}`}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Optional Collapsed Secondary Filter Panel */}
      <AnimatePresence initial={false}>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden mb-6"
          >
            <div className="rounded-2xl bg-white border border-obsidian/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Ölçü"
                  value={filters.sizeClass}
                  onChange={(e) => onChangeFilters({ ...filters, sizeClass: e.target.value })}
                  className="px-3.5 py-2 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian focus:outline-none focus:border-bronze cursor-pointer"
                >
                  {SIZE_CLASS_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      Ölçü: {opt.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Renk"
                  value={filters.colorFamily}
                  onChange={(e) => onChangeFilters({ ...filters, colorFamily: e.target.value })}
                  className="px-3.5 py-2 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian focus:outline-none focus:border-bronze cursor-pointer"
                >
                  {COLOR_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      Renk: {c}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Kullanım Alanı"
                  value={filters.room}
                  onChange={(e) => onChangeFilters({ ...filters, room: e.target.value })}
                  className="px-3.5 py-2 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian focus:outline-none focus:border-bronze cursor-pointer"
                >
                  {ROOM_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      Alan: {r}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Seri Seçin"
                  value={filters.collectionId}
                  onChange={(e) =>
                    onChangeFilters({
                      ...filters,
                      categoryId: 'all',
                      collectionId: e.target.value,
                    })
                  }
                  className="px-3.5 py-2 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian focus:outline-none focus:border-bronze cursor-pointer"
                >
                  <option value="all">Seri: Tümü</option>
                  {COLLECTIONS.map((col) => (
                    <option key={col.id} value={col.id}>
                      Seri: {col.name}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-bronze hover:bg-bronze/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Temizle
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Result Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs text-stone-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            <strong className="font-mono text-obsidian">{filteredProducts.length}</strong> model
            listeleniyor
          </span>

          {filters.collectionId !== 'all' && activeCollectionLabel && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, collectionId: 'all' })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-limestone text-obsidian text-[11px] font-medium cursor-pointer hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              {activeCollectionLabel} <X className="w-3 h-3" />
            </button>
          )}
          {filters.sizeClass !== 'all' && activeSizeLabel && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, sizeClass: 'all' })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-limestone text-obsidian text-[11px] font-medium cursor-pointer hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              {activeSizeLabel} <X className="w-3 h-3" />
            </button>
          )}
          {filters.room !== 'Tümü' && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, room: 'Tümü' })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-limestone text-obsidian text-[11px] font-medium cursor-pointer hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              {filters.room} <X className="w-3 h-3" />
            </button>
          )}
          {filters.colorFamily !== 'Tümü' && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, colorFamily: 'Tümü' })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-limestone text-obsidian text-[11px] font-medium cursor-pointer hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              {filters.colorFamily} <X className="w-3 h-3" />
            </button>
          )}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-bronze hover:underline cursor-pointer ml-1"
            >
              Sıfırla
            </button>
          )}
        </div>

        <span className="hidden sm:inline text-stone-muted/80">
          Detay ve ölçüler için halıya tıklayın
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-obsidian/10 py-16 px-6 text-center">
          <p className="font-serif text-3xl text-obsidian">Aramanıza uygun model bulunamadı</p>
          <p className="text-sm text-stone-muted mt-2">
            Filtreleri sıfırlayarak tüm halı modellerini görebilirsiniz.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 px-6 py-3 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.14em] font-medium hover:bg-bronze transition-colors cursor-pointer"
          >
            Tüm Modelleri Göster
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {displayedProducts.map((product) => {
              const sizes = getSizesForProduct(product);
              const hasSizes = sizes.length > 0;
              const minM2 = hasSizes ? Math.min(...sizes.map((s) => s.areaM2)) : 0;
              const maxM2 = hasSizes ? Math.max(...sizes.map((s) => s.areaM2)) : 0;

              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product, filteredProducts)}
                  className="group bg-white rounded-2xl overflow-hidden border border-obsidian/10 hover:border-bronze/50 transition-all duration-300 hover:shadow-[0_18px_40px_rgba(21,20,18,0.07)] cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-3/4 overflow-hidden bg-limestone">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                    />
                    <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-obsidian shadow-md flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-[0.14em] text-bronze font-semibold truncate">
                          {product.collectionName}
                        </span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-alabaster text-stone-muted shrink-0">
                          {product.code}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl text-obsidian leading-snug group-hover:text-bronze transition-colors truncate mt-1">
                        {product.name}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-obsidian/8 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-stone-muted font-mono text-[11px] tabular-nums">
                        <Maximize2 className="w-3 h-3 text-bronze" />
                        {hasSizes ? `${formatM2(minM2)} – ${formatM2(maxM2)}` : 'Özel Ölçü'}
                      </span>
                      <span className="text-[11px] font-semibold text-obsidian uppercase tracking-[0.12em] group-hover:text-bronze transition-colors">
                        İncele →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleCount < filteredProducts.length && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="px-7 py-3.5 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.14em] font-semibold hover:bg-bronze transition-colors cursor-pointer"
              >
                Daha Fazla Göster (+{Math.min(PAGE_SIZE, filteredProducts.length - visibleCount)})
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredProducts.length)}
                className="px-6 py-3.5 rounded-full bg-white border border-obsidian/15 text-obsidian text-xs uppercase tracking-[0.14em] font-medium hover:border-bronze transition-colors cursor-pointer"
              >
                Tümünü Gör ({filteredProducts.length})
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
