import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS, RugProduct, formatM2, getSizesForProduct } from '../data/catalog';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: RugProduct) => void;
}

export function SearchModal({ isOpen, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const sizes = getSizesForProduct(p);
      const sizeText = sizes.map((s) => `${s.label} ${s.commonName} ${formatM2(s.areaM2)}`).join(' ');
      const haystack = `${p.name} ${p.code} ${p.collectionName} ${p.colorFamily} ${p.specs.yarn} ${p.rooms.join(' ')} ${sizeText}`.toLocaleLowerCase('tr-TR');
      return haystack.includes(q);
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-obsidian/65 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-alabaster border border-obsidian/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-obsidian/10 bg-white">
          <Search className="w-5 h-5 text-bronze shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Model adı, kod (MO04, ASN05, 1954, EZ08), seri veya ölçü (6 m², Yuvarlak) arayın..."
            className="w-full bg-transparent text-sm sm:text-base text-obsidian placeholder:text-stone-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-limestone text-stone-muted cursor-pointer"
            aria-label="Aramayı Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="px-5 py-2.5 bg-limestone/50 border-b border-obsidian/8 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-stone-muted">Hızlı Arama:</span>
          {['Monarch', 'Asena', 'Bianca', 'Nazenin', 'Enzo', 'Yuvarlak', 'Tavşan Postu', '12 m²'].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 rounded-full bg-white border border-obsidian/10 text-obsidian hover:border-bronze transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-obsidian/8">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-stone-muted">
              “{query}” için eşleşen halı modeli bulunamadı.
            </div>
          ) : (
            results.map((product) => {
              const sizes = getSizesForProduct(product);
              const hasSizes = sizes.length > 0;
              const minM2 = hasSizes ? Math.min(...sizes.map((s) => s.areaM2)) : 0;
              const maxM2 = hasSizes ? Math.max(...sizes.map((s) => s.areaM2)) : 0;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="w-full px-5 py-3.5 flex items-center gap-4 hover:bg-white transition-colors text-left cursor-pointer group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-16 rounded-lg object-cover shrink-0 border border-obsidian/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-bronze">
                      <span>{product.code}</span>
                      <span>·</span>
                      <span className="uppercase tracking-wider">{product.collectionName}</span>
                    </div>
                    <div className="font-serif text-xl text-obsidian truncate">{product.name}</div>
                    <div className="text-xs text-stone-muted font-mono tabular-nums mt-0.5">
                      {hasSizes ? `${formatM2(minM2)} – ${formatM2(maxM2)}` : 'Özel Ölçü / Stok Teyitli'}
                      {product.specs.pileHeightMm !== undefined ? ` · ${product.specs.pileHeightMm} mm hav` : ''}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-muted group-hover:text-obsidian group-hover:translate-x-1 transition-all shrink-0" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

