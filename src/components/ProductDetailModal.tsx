import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Flame,
  Info,
  Layers,
  MessageCircle,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { RugProduct, RugSize, formatM2, getSizesForProduct } from '../data/catalog';
import { siteConfig } from '../data/siteConfig';

interface ProductDetailModalProps {
  product: RugProduct | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

function getShortSizeBadge(sz: RugSize): string {
  switch (sz.id) {
    case '300x400':
      return '12 m²';
    case '240x340':
      return '8 m²';
    case '200x300':
    case '200x290':
      return '6 m²';
    case '180x250':
      return '4,5 m²';
    case '170x250':
      return '4,25 m²';
    case '160x230':
      return '4 m²';
    case '120x180':
      return '2 m²';
    default:
      return formatM2(sz.areaM2);
  }
}

export function ProductDetailModal({
  product,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProductDetailModalProps) {
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [activePhoto, setActivePhoto] = useState<'main' | 'detail'>('main');
  const [zoomed, setZoomed] = useState(false);
  const [customWidth, setCustomWidth] = useState<number>(100);
  const [customLength, setCustomLength] = useState<number>(300);
  const [useCustomRunner, setUseCustomRunner] = useState(false);
  const [copied, setCopied] = useState(false);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const desktopScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      mobileScrollRef.current?.scrollTo({ top: 0 });
      desktopScrollRef.current?.scrollTo({ top: 0 });
      const sizes = getSizesForProduct(product);
      const defaultSize = sizes.find((s) => s.id === '200x290') ?? sizes[0];
      setSelectedSizeId(defaultSize?.id ?? '');
      setActivePhoto('main');
      setZoomed(false);
      const isRunnerOnly =
        product.rooms.includes('Koridor / Yolluk') && !product.rooms.includes('Salon');
      setCustomWidth(isRunnerOnly ? 80 : 160);
      setCustomLength(isRunnerOnly ? 300 : 230);
      setUseCustomRunner(false);
      setCopied(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!product) return;
      if (e.key === 'Escape') onClose();
      const target = e.target as HTMLElement | null;
      const inInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      if (!inInput && e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      }
      if (!inInput && e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose, onPrev, onNext]);

  if (!product) return null;

  const sizes = getSizesForProduct(product);
  const hasFixedSizes = sizes.length > 0;
  const selectedSize = sizes.find((s) => s.id === selectedSizeId) ?? sizes[0];
  const customAreaM2 = (customWidth * customLength) / 10000;

  // Group sizes cleanly so customers can scan them in 1 second
  const roomSizes = sizes
    .filter((s) => s.sizeClass !== 'yolluk' && s.sizeClass !== 'yuvarlak')
    .sort((a, b) => a.areaM2 - b.areaM2);
  const runnerSizes = sizes
    .filter((s) => s.sizeClass === 'yolluk')
    .sort((a, b) => a.widthCm - b.widthCm || a.lengthCm - b.lengthCm);
  const roundSizes = sizes
    .filter((s) => s.sizeClass === 'yuvarlak')
    .sort((a, b) => a.widthCm - b.widthCm);

  const activeMeasureText =
    !hasFixedSizes || useCustomRunner
      ? `${customWidth} × ${customLength} cm (${formatM2(customAreaM2)} · Özel Ölçü Talebi)`
      : selectedSize
        ? `${selectedSize.label} (${formatM2(selectedSize.areaM2)} · ${selectedSize.commonName})`
        : 'Ölçü & Stok Bilgisi';

  const whatsappText = encodeURIComponent(
    `Merhaba Rıdvan Halı, dijital kataloğunuzdaki ${product.name} (${product.code}) modeli için ${activeMeasureText} hakkında bilgi almak istiyorum.`
  );
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${whatsappText}`;

  const copySummary = () => {
    const text = `${siteConfig.brandDisplay} | ${product.name} (${product.code}) — ${activeMeasureText}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Build verified technical spec rows
  const specRows: { label: string; value: string }[] = [];
  if (product.specs.brand) specRows.push({ label: 'Marka / Seri', value: product.specs.brand });
  if (product.specs.yarn) specRows.push({ label: 'İplik Türü', value: product.specs.yarn });
  if (product.specs.pileHeightMm !== undefined) {
    specRows.push({ label: 'Hav Yüksekliği', value: `${product.specs.pileHeightMm} mm` });
  }
  if (product.specs.density) {
    specRows.push({ label: 'Dokuma Sıklığı', value: product.specs.density });
  }
  if (product.specs.weightGrM2 !== undefined) {
    specRows.push({ label: 'Ağırlık', value: `${product.specs.weightGrM2} gr / m²` });
  }
  if (product.specs.backing) specRows.push({ label: 'Taban', value: product.specs.backing });
  if (product.specs.edge) specRows.push({ label: 'Kenar', value: product.specs.edge });
  if (product.specs.rollInfo) specRows.push({ label: 'Rulo Seçenekleri', value: product.specs.rollInfo });
  if (product.specs.cutForms) specRows.push({ label: 'Kesim Formları', value: product.specs.cutForms });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-obsidian/72 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 lg:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-315 h-full sm:h-[92vh] bg-alabaster sm:rounded-3xl overflow-hidden shadow-2xl border border-obsidian/15 flex flex-col"
        >
          {/* Mobile Slim Sticky Top Bar (zero overlap with photo, always accessible while scrolling) */}
          <div className="lg:hidden shrink-0 z-30 bg-alabaster/95 backdrop-blur-md border-b border-obsidian/10 px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.16em] text-bronze font-semibold truncate">
                {product.collectionName}
              </div>
              <div className="font-serif text-lg text-obsidian leading-tight truncate">
                {product.name}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {onPrev && onNext && totalCount && totalCount > 1 && (
                <div className="inline-flex items-center rounded-full bg-white border border-obsidian/15 overflow-hidden">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Önceki Halı"
                    className="p-2 text-obsidian hover:bg-obsidian hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {currentIndex !== undefined && (
                    <span className="px-1.5 text-[11px] text-stone-muted tabular-nums select-none">
                      {currentIndex + 1}/{totalCount}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Sonraki Halı"
                    className="p-2 text-obsidian hover:bg-obsidian hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Detayı Kapat"
                className="w-9 h-9 rounded-full bg-white hover:bg-obsidian text-obsidian hover:text-white border border-obsidian/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop Floating Close & Prev/Next Controls */}
          <div className="hidden lg:flex absolute top-4 right-4 z-30 items-center gap-2">
            {onPrev && onNext && totalCount && totalCount > 1 && (
              <div className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-md border border-obsidian/15 shadow-md overflow-hidden">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Önceki Halı"
                  title="Önceki Halı (←)"
                  className="p-2.5 text-obsidian hover:bg-obsidian hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {currentIndex !== undefined && (
                  <span className="px-2 text-xs text-stone-muted tabular-nums select-none">
                    {currentIndex + 1}/{totalCount}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Sonraki Halı"
                  title="Sonraki Halı (→)"
                  className="p-2.5 text-obsidian hover:bg-obsidian hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Detayı Kapat"
              className="w-10 h-10 rounded-full bg-white/95 hover:bg-obsidian text-obsidian hover:text-white border border-obsidian/15 flex items-center justify-center transition-colors shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body: Single smooth scroll on mobile/tablet; split-screen on desktop */}
          <div
            ref={mobileScrollRef}
            className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden flex flex-col lg:grid lg:grid-cols-12"
          >
            {/* LEFT: Clean Unobstructed Visual Gallery */}
            <div className="lg:col-span-5 bg-limestone relative flex flex-col justify-between shrink-0 lg:h-full lg:overflow-hidden">
              <div className="relative aspect-3/4 sm:aspect-4/5 lg:aspect-auto lg:flex-1 overflow-hidden">
                <img
                  src={activePhoto === 'detail' && product.detailImage ? product.detailImage : product.image}
                  alt={product.name}
                  onClick={() => setZoomed((z) => !z)}
                  className={`w-full h-full object-cover transition-transform duration-500 cursor-zoom-in ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
              </div>

              {/* Bottom Photo Controls */}
              <div className="p-3.5 sm:p-4 bg-obsidian/92 text-white flex items-center justify-between gap-3">
                {product.detailImage ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActivePhoto('main');
                        setZoomed(false);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        activePhoto === 'main'
                          ? 'bg-white text-obsidian'
                          : 'bg-white/10 text-white/75 hover:bg-white/20'
                      }`}
                    >
                      Mekan Görünümü
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePhoto('detail');
                        setZoomed(false);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        activePhoto === 'detail'
                          ? 'bg-white text-obsidian'
                          : 'bg-white/10 text-white/75 hover:bg-white/20'
                      }`}
                    >
                      Yakın Çekim
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/22 text-xs font-medium text-white transition-colors cursor-pointer"
                  >
                    {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                    {zoomed ? 'Uzaklaştır' : 'Görseli Yakınlaştır'}
                  </button>
                )}

                <span className="text-xs text-champagne">
                  Kod: {product.code}
                </span>
              </div>
            </div>

            {/* RIGHT: Clean, Easy-to-Scan Details & Size Selector */}
            <div
              ref={desktopScrollRef}
              className="lg:col-span-7 lg:h-full lg:overflow-y-auto p-5 sm:p-8 lg:p-9 space-y-6"
            >
              {/* Header Info */}
              <div className="lg:pr-28">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
                  {product.collectionName}
                </span>
                <span className="px-2 py-0.5 rounded bg-limestone text-xs font-medium text-obsidian">
                  {product.code}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-obsidian leading-tight">
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-stone-muted leading-relaxed">{product.description}</p>

              {/* Color Swatches */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-stone-muted">Renkler:</span>
                {product.colors.map((c) => (
                  <span
                    key={c.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-obsidian/10 text-xs text-obsidian"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-obsidian/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Clean Grouped Size Selector */}
            <div className="rounded-2xl bg-white border border-obsidian/10 p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-bronze" />
                  <h3 className="text-sm font-semibold text-obsidian">
                    {hasFixedSizes ? 'Ölçü Seçin' : 'Özel Ölçü Belirleyin'}
                  </h3>
                </div>
                {hasFixedSizes && product.specs.customRunner && (
                  <button
                    type="button"
                    onClick={() => setUseCustomRunner((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      useCustomRunner
                        ? 'bg-bronze text-white'
                        : 'bg-alabaster text-bronze hover:bg-limestone'
                    }`}
                  >
                    <Scissors className="w-3.5 h-3.5" />
                    {useCustomRunner ? 'Standart Ölçüler' : 'Özel Ölçü Gir'}
                  </button>
                )}
              </div>

              {hasFixedSizes && !useCustomRunner ? (
                <>
                  <div className="space-y-4">
                    {/* Group 1: Oda & Salon Halıları */}
                    {roomSizes.length > 0 && (
                      <div>
                        <div className="text-xs font-medium text-stone-muted mb-2">
                          Oda & Salon Halıları
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {roomSizes.map((sz) => {
                            const active = sz.id === selectedSize?.id;
                            return (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() => setSelectedSizeId(sz.id)}
                                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm transition-all cursor-pointer tabular-nums ${
                                  active
                                    ? 'bg-obsidian border-obsidian text-white font-semibold shadow-sm'
                                    : 'bg-alabaster/70 border-obsidian/12 text-obsidian hover:border-bronze'
                                }`}
                              >
                                <span>{sz.widthCm} × {sz.lengthCm}</span>
                                <span
                                  className={`text-xs px-1.5 py-0.5 rounded-md ${
                                    active
                                      ? 'bg-white/15 text-champagne'
                                      : 'bg-white text-bronze font-medium'
                                  }`}
                                >
                                  {getShortSizeBadge(sz)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Group 2: Yolluklar */}
                    {runnerSizes.length > 0 && (
                      <div>
                        <div className="text-xs font-medium text-stone-muted mb-2">
                          Koridor & Yolluk (cm)
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {runnerSizes.map((sz) => {
                            const active = sz.id === selectedSize?.id;
                            return (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() => setSelectedSizeId(sz.id)}
                                className={`px-3.5 py-2 rounded-xl border text-sm transition-all cursor-pointer tabular-nums ${
                                  active
                                    ? 'bg-obsidian border-obsidian text-white font-semibold shadow-sm'
                                    : 'bg-alabaster/70 border-obsidian/12 text-obsidian hover:border-bronze'
                                }`}
                              >
                                {sz.widthCm} × {sz.lengthCm}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Group 3: Yuvarlak Halılar */}
                    {roundSizes.length > 0 && (
                      <div>
                        <div className="text-xs font-medium text-stone-muted mb-2">
                          Yuvarlak Halı (Çap)
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {roundSizes.map((sz) => {
                            const active = sz.id === selectedSize?.id;
                            return (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() => setSelectedSizeId(sz.id)}
                                className={`px-3.5 py-2 rounded-xl border text-sm transition-all cursor-pointer tabular-nums ${
                                  active
                                    ? 'bg-obsidian border-obsidian text-white font-semibold shadow-sm'
                                    : 'bg-alabaster/70 border-obsidian/12 text-obsidian hover:border-bronze'
                                }`}
                              >
                                Ø {sz.widthCm} cm
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Single Clean Selection Line */}
                  {selectedSize && (
                    <div className="pt-3.5 border-t border-obsidian/8 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-obsidian font-medium">
                        Seçili:{' '}
                        <strong className="text-bronze">
                          {selectedSize.label} ({formatM2(selectedSize.areaM2)})
                        </strong>
                      </span>
                      <span className="text-stone-muted">{selectedSize.commonName}</span>
                    </div>
                  )}
                </>
              ) : (
                /* Custom Sizing Controls */
                <div className="space-y-4">
                  {product.sizeNote && (
                    <p className="text-xs text-stone-muted leading-relaxed bg-alabaster/80 rounded-xl p-3.5">
                      {product.sizeNote}
                    </p>
                  )}

                  <div className="p-4 rounded-xl bg-alabaster border border-bronze/25 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-obsidian">İstediğiniz Ölçü</span>
                      <span className="text-sm font-semibold text-bronze tabular-nums">
                        {customWidth} × {customLength} cm ({formatM2(customAreaM2)})
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-stone-muted flex justify-between mb-1.5">
                          <span>En (Genişlik)</span>
                          <span className="font-semibold text-obsidian">{customWidth} cm</span>
                        </label>
                        <input
                          type="range"
                          min={60}
                          max={300}
                          step={10}
                          value={customWidth}
                          onChange={(e) => setCustomWidth(Number(e.target.value))}
                          className="w-full accent-bronze cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-stone-muted flex justify-between mb-1.5">
                          <span>Boy (Uzunluk)</span>
                          <span className="font-semibold text-obsidian">{customLength} cm</span>
                        </label>
                        <input
                          type="range"
                          min={100}
                          max={600}
                          step={10}
                          value={customLength}
                          onChange={(e) => setCustomLength(Number(e.target.value))}
                          className="w-full accent-bronze cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Direct Inquiry Actions Right Below Size Selection */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.14em] font-semibold hover:bg-bronze transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp’tan Fiyat & Stok Sor
                </a>
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-full bg-alabaster border border-obsidian/12 text-xs font-medium text-obsidian hover:border-bronze transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Kopyalandı' : 'Kodu Kopyala'}
                </button>
              </div>
            </div>

            {/* Technical Specifications */}
            {specRows.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.16em] font-semibold text-obsidian mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-bronze" />
                  Ürün Özellikleri
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {specRows.map((item) => (
                    <div
                      key={item.label}
                      className="p-3 rounded-xl bg-white border border-obsidian/8"
                    >
                      <div className="text-[11px] text-stone-muted">{item.label}</div>
                      <div className="text-xs sm:text-[13px] font-semibold text-obsidian mt-0.5 leading-snug">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                {(product.specs.underfloorHeating ||
                  product.specs.dustFree ||
                  product.specs.robotVacuum ||
                  product.specs.easyClean) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.specs.underfloorHeating && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <Flame className="w-3.5 h-3.5 text-bronze" />
                        Yerden Isıtmaya Uygun
                      </span>
                    )}
                    {product.specs.dustFree && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-bronze" />
                        Keçeleşmez & Tozumaz
                      </span>
                    )}
                    {product.specs.robotVacuum && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-bronze" />
                        Robot Süpürge Uyumlu
                      </span>
                    )}
                    {product.specs.easyClean && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <Check className="w-3.5 h-3.5 text-bronze" />
                        Kolay Temizlenir
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Care Notes */}
            <div className="rounded-2xl bg-limestone/50 border border-obsidian/8 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-obsidian mb-2">
                <Info className="w-4 h-4 text-bronze" />
                Kullanım & Bakım
              </div>
              <ul className="space-y-1 text-xs text-stone-muted leading-relaxed list-disc pl-4">
                {product.careInstructions.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
