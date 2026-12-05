import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  Maximize2,
  RotateCcw,
  Scissors,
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
  onSelectProduct: (product: RugProduct, contextList: RugProduct[]) => void;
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
  const [filtersOpen, setFiltersOpen] = useState(false);

  const secondaryFilterCount =
    (filters.room !== 'Tümü' ? 1 : 0) +
    (filters.sizeClass !== 'all' ? 1 : 0) +
    (filters.colorFamily !== 'Tümü' ? 1 : 0) +
    (filters.onlyCustomRunner ? 1 : 0);

  const hasActiveFilters =
    filters.collectionId !== 'all' || secondaryFilterCount > 0 || filters.search.trim() !== '';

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

  const activeSizeLabel = SIZE_CLASS_OPTIONS.find((s) => s.id === filters.sizeClass)?.label;

  return (
    <section
      id="katalog"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto border-t border-obsidian/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
            02 / Ürün Kataloğu
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-obsidian mt-3 leading-[1.03]">
            Koleksiyonları <span className="italic font-light text-stone-muted">detaylı inceleyin.</span>
          </h2>
        </div>

        {/* Search + Single Collapsible Filter Trigger */}
        <div className="flex items-center gap-2.5 w-full lg:w-auto">
          <div className="flex-1 lg:w-80 relative">
            <Search className="w-4 h-4 text-stone-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
              placeholder="Model, kod (MO04, 1954) veya seri ara..."
              className="w-full pl-11 pr-9 py-3 rounded-full bg-white border border-obsidian/12 text-sm text-obsidian placeholder:text-stone-muted/70 focus:outline-none focus:border-bronze transition-colors"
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
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] border transition-all cursor-pointer shrink-0 ${
              filtersOpen || secondaryFilterCount > 0
                ? 'bg-obsidian border-obsidian text-alabaster'
                : 'bg-white border-obsidian/15 text-obsidian hover:border-bronze'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filtrele</span>
            {secondaryFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-champagne text-obsidian font-mono text-[10px] flex items-center justify-center">
                {secondaryFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Clean Single-Row Collection Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4">
        <button
          type="button"
          onClick={() => onChangeFilters({ ...filters, collectionId: 'all' })}
          className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            filters.collectionId === 'all'
              ? 'bg-obsidian text-alabaster'
              : 'bg-white border border-obsidian/10 text-obsidian/80 hover:border-bronze'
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
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-obsidian text-alabaster'
                  : 'bg-white border border-obsidian/10 text-obsidian/80 hover:border-bronze'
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

      {/* Collapsible Secondary Filter Drawer (m², Alan, Renk, Özel Kesim) */}
      <AnimatePresence initial={false}>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mb-6"
          >
            <div className="rounded-2xl bg-white border border-obsidian/10 p-5 space-y-4 shadow-[0_12px_36px_rgba(21,20,18,0.03)]">
              {/* Size Class Pills */}
              <div className="flex flex-wrap items-center gap-2">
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

              {/* Room, Color & Custom Cut Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-obsidian/8">
                <div className="flex flex-wrap items-center gap-2.5">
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
                    aria-label="Renk Tonu"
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

                  <button
                    type="button"
                    onClick={() =>
                      onChangeFilters({ ...filters, onlyCustomRunner: !filters.onlyCustomRunner })
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      filters.onlyCustomRunner
                        ? 'bg-bronze border-bronze text-white'
                        : 'bg-alabaster border-obsidian/12 text-obsidian hover:border-bronze'
                    }`}
                  >
                    <Scissors className="w-3.5 h-3.5" />
                    Özel Kesim / Özel Ölçü
                  </button>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-bronze hover:bg-bronze/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Filtreleri Temizle
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filter Summary Chips & Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7 text-xs text-stone-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            <strong className="font-mono text-obsidian">{filteredProducts.length}</strong> model
            bulundu
          </span>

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
          Ebat ve detaylar için halıya tıklayın
        </span>
      </div>

      {/* Product Grid — Zero Clashing Overlays on Photos */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-obsidian/10 py-20 px-6 text-center">
          <p className="font-serif text-3xl text-obsidian">Seçili filtrelere uygun model bulunamadı</p>
          <p className="text-sm text-stone-muted mt-2">
            Filtreleri temizleyerek tüm Rıdvan Halı koleksiyonlarını görüntüleyebilirsiniz.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {displayedProducts.map((product) => {
              const sizes = getSizesForProduct(product);
              const hasSizes = sizes.length > 0;
              const minM2 = hasSizes ? Math.min(...sizes.map((s) => s.areaM2)) : 0;
              const maxM2 = hasSizes ? Math.max(...sizes.map((s) => s.areaM2)) : 0;

              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product, filteredProducts)}
                  className="group bg-white rounded-3xl overflow-hidden border border-obsidian/10 hover:border-bronze/50 transition-all duration-500 hover:shadow-[0_22px_50px_rgba(21,20,18,0.08)] cursor-pointer flex flex-col"
                >
                  {/* 100% Clean, Unobstructed Product Photo */}
                  <div className="relative aspect-3/4 overflow-hidden bg-limestone">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                    />
                    <div className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 text-obsidian shadow-md flex items-center justify-center opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Clean Structured Card Footer */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold truncate">
                          {product.collectionName}
                        </span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-alabaster border border-obsidian/8 text-obsidian/80 shrink-0">
                          {product.code}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 mt-1.5">
                        <h3 className="font-serif text-2xl text-obsidian leading-snug group-hover:text-bronze transition-colors truncate">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-1 shrink-0" title="Renk Paleti">
                          {product.colors.map((c) => (
                            <span
                              key={c.name}
                              className="w-3 h-3 rounded-full border border-obsidian/20"
                              style={{ backgroundColor: c.hex }}
                              title={c.name}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Clean m² + Pile Meta Row */}
                    <div className="pt-3.5 border-t border-obsidian/8 flex items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2 text-obsidian/80 font-mono text-[11px] tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Maximize2 className="w-3 h-3 text-bronze" />
                          {hasSizes ? `${formatM2(minM2)} – ${formatM2(maxM2)}` : 'Özel Ölçü'}
                        </span>
                        {product.specs.pileHeightMm !== undefined && (
                          <span className="inline-flex items-center gap-1 text-stone-muted">
                            · <Layers className="w-3 h-3 text-bronze" />
                            {product.specs.pileHeightMm} mm
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-obsidian uppercase tracking-[0.12em] shrink-0 group-hover:text-bronze transition-colors">
                        İncele →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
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
