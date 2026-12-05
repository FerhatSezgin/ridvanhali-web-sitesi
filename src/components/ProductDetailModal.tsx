import { useEffect, useState } from 'react';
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
import { RugProduct, formatM2, getSizesForProduct } from '../data/catalog';
import { siteConfig } from '../data/siteConfig';

interface ProductDetailModalProps {
  product: RugProduct | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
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

  useEffect(() => {
    if (product) {
      const sizes = getSizesForProduct(product);
      const defaultSize = sizes.find((s) => s.id === '200x290') ?? sizes[0];
      setSelectedSizeId(defaultSize?.id ?? '');
      setActivePhoto('main');
      setZoomed(false);
      // For custom-only products (no fixed size list), default to sensible En x Boy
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

  // Build ONLY verified, real technical spec entries (zero placeholder/guessed specs)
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
    specRows.push({ label: 'Metrekare Ağırlığı', value: `${product.specs.weightGrM2} gr / m²` });
  }
  if (product.specs.backing) specRows.push({ label: 'Taban Yapısı', value: product.specs.backing });
  if (product.specs.edge) specRows.push({ label: 'Kenar / Saçak', value: product.specs.edge });
  if (product.specs.rollInfo) specRows.push({ label: 'Rulo Seçenekleri', value: product.specs.rollInfo });
  if (product.specs.cutForms) specRows.push({ label: 'Kesim Formları', value: product.specs.cutForms });
  if (hasFixedSizes) {
    specRows.push({ label: 'Katalog Ebat Sayısı', value: `${sizes.length} Standart Ebat` });
  }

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
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-315 h-full sm:h-[92vh] bg-alabaster sm:rounded-3xl overflow-hidden shadow-2xl border border-obsidian/15 grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Floating Close & Prev/Next Controls */}
          <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
            {onPrev && onNext && totalCount && totalCount > 1 && (
              <div className="inline-flex items-center rounded-full bg-white/92 backdrop-blur-md border border-obsidian/15 shadow-md overflow-hidden">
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
                  <span className="px-2 font-mono text-[11px] text-stone-muted tabular-nums select-none">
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
              className="w-10 h-10 rounded-full bg-white/92 hover:bg-obsidian text-obsidian hover:text-white border border-obsidian/15 flex items-center justify-center transition-colors shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* LEFT: Visual Gallery */}
          <div className="lg:col-span-5 bg-limestone relative flex flex-col justify-between overflow-hidden min-h-85 lg:min-h-full">
            <div className="relative flex-1 overflow-hidden">
              <img
                src={activePhoto === 'detail' && product.detailImage ? product.detailImage : product.image}
                alt={product.name}
                onClick={() => setZoomed((z) => !z)}
                className={`w-full h-full object-cover transition-transform duration-700 cursor-zoom-in ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian/45 via-transparent to-transparent pointer-events-none" />

              {/* Top left code pill */}
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full bg-obsidian/75 backdrop-blur-md text-white font-mono text-xs">
                  {product.code}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="p-2 rounded-full bg-white/85 backdrop-blur-md text-obsidian hover:bg-white transition-colors cursor-pointer"
                  title={zoomed ? 'Uzaklaştır' : 'Görseli Yakınlaştır'}
                >
                  {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Bottom Photo Switcher / Zoom Strip */}
            <div className="p-4 bg-obsidian/90 backdrop-blur-md text-white flex items-center justify-between gap-3">
              {product.detailImage ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhoto('main');
                      setZoomed(false);
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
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
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      activePhoto === 'detail'
                        ? 'bg-white text-obsidian'
                        : 'bg-white/10 text-white/75 hover:bg-white/20'
                    }`}
                  >
                    Doku Yakın Çekim
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/22 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                  {zoomed ? 'Normal Görünüme Dön' : 'Görseli Yakınlaştır'}
                </button>
              )}

              <span className="hidden sm:inline font-mono text-[11px] text-champagne">
                {product.specs.pileHeightMm !== undefined
                  ? `${product.specs.pileHeightMm} mm Hav`
                  : product.specs.brand ?? product.collectionName}
              </span>
            </div>
          </div>

          {/* RIGHT: Interactive Specifications & m² Panel */}
          <div className="lg:col-span-7 overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Header Info */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold">
                  {product.collectionName} Koleksiyonu
                </span>
                <span className="text-obsidian/25">•</span>
                <span className="text-xs text-stone-muted">{product.colorFamily}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-obsidian leading-[1.05]">
                {product.name}
              </h2>
              <p className="mt-3 text-sm text-stone-muted leading-relaxed">{product.description}</p>

              {/* Color Swatches */}
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-stone-muted">Renkler:</span>
                  {product.colors.map((c) => (
                    <span
                      key={c.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-obsidian/10 text-[11px] text-obsidian"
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
            </div>

            {/* Interactive Ebat & Metrekare (m²) Selector OR Honest Custom Size Estimator */}
            <div className="rounded-2xl bg-white border border-obsidian/10 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-bronze" />
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-obsidian">
                    {hasFixedSizes
                      ? 'Katalog Ölçü & Metrekare (m²) Seçenekleri'
                      : 'Özel Ölçü & Alan Hesaplama'}
                  </h3>
                </div>
                {hasFixedSizes && product.specs.customRunner && (
                  <button
                    type="button"
                    onClick={() => setUseCustomRunner((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                      useCustomRunner
                        ? 'bg-bronze text-white'
                        : 'bg-alabaster text-bronze hover:bg-limestone'
                    }`}
                  >
                    <Scissors className="w-3 h-3" />
                    {useCustomRunner ? 'Standart Ölçülere Dön' : 'Özel Ölçü Hesapla'}
                  </button>
                )}
              </div>

              {hasFixedSizes && !useCustomRunner ? (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                    {sizes.map((sz) => {
                      const active = sz.id === selectedSize?.id;
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => setSelectedSizeId(sz.id)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-obsidian border-obsidian text-white shadow-md'
                              : 'bg-alabaster/70 border-obsidian/10 text-obsidian hover:border-bronze'
                          }`}
                        >
                          <div className="font-mono text-xs font-semibold tabular-nums">
                            {sz.label}
                          </div>
                          <div
                            className={`font-mono text-[11px] mt-1 tabular-nums ${
                              active ? 'text-champagne' : 'text-bronze'
                            }`}
                          >
                            {formatM2(sz.areaM2)}
                          </div>
                          <div
                            className={`text-[10px] mt-0.5 truncate ${
                              active ? 'text-white/70' : 'text-stone-muted'
                            }`}
                          >
                            {sz.commonName}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedSize && (
                    <div className="mt-4 p-4 rounded-xl bg-alabaster border border-obsidian/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-obsidian">
                          Seçili Ölçü:{' '}
                          <span className="font-mono text-bronze">
                            {selectedSize.label} — {formatM2(selectedSize.areaM2)}
                          </span>
                        </div>
                        <p className="text-xs text-stone-muted mt-1">{selectedSize.roomFit}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border border-obsidian/10 font-mono text-xs font-semibold text-obsidian shrink-0 self-start sm:self-center">
                        {selectedSize.commonName}
                      </span>
                    </div>
                  )}
                </>
              ) : (
                /* Custom / On-Request Sizing Calculator (100% honest — no guessed fixed sizes) */
                <div className="space-y-4">
                  {product.sizeNote && (
                    <p className="text-xs text-stone-muted leading-relaxed bg-alabaster/80 border border-obsidian/8 rounded-xl p-3.5">
                      {product.sizeNote}
                    </p>
                  )}

                  <div className="p-4 rounded-xl bg-alabaster border border-bronze/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-obsidian">
                        İstediğiniz Ölçüyü Belirleyin
                      </span>
                      <span className="font-mono text-base font-semibold text-bronze tabular-nums">
                        {formatM2(customAreaM2)}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] text-stone-muted flex justify-between mb-1.5">
                          <span>En (Genişlik)</span>
                          <span className="font-mono font-semibold text-obsidian">
                            {customWidth} cm
                          </span>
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
                        <label className="text-[11px] text-stone-muted flex justify-between mb-1.5">
                          <span>Boy (Uzunluk)</span>
                          <span className="font-mono font-semibold text-obsidian">
                            {customLength} cm
                          </span>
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
                    <p className="text-[11px] text-stone-muted">
                      Talep ölçünüz:{' '}
                      <strong className="font-mono text-obsidian">
                        {customWidth} × {customLength} cm ({formatM2(customAreaM2)})
                      </strong>{' '}
                      — Aşağıdaki WhatsApp butonuna bastığınızda bu ölçü otomatik olarak mesajınıza eklenir.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Technical Specifications Grid — Only verified real fields */}
            {specRows.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-obsidian mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-bronze" />
                  Teknik Özellikler
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {specRows.map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-xl bg-white border border-obsidian/8"
                    >
                      <div className="text-[10px] uppercase tracking-[0.14em] text-stone-muted">
                        {item.label}
                      </div>
                      <div className="text-xs sm:text-[13px] font-semibold text-obsidian mt-1 leading-snug">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Capability Badges (only when explicitly verified) */}
                {(product.specs.underfloorHeating ||
                  product.specs.dustFree ||
                  product.specs.robotVacuum ||
                  product.specs.easyClean) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.specs.underfloorHeating && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <Flame className="w-3.5 h-3.5 text-bronze" />
                        Yerden Isıtmaya Uygun
                      </span>
                    )}
                    {product.specs.dustFree && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-bronze" />
                        Keçeleşmez & Tozumaz
                      </span>
                    )}
                    {product.specs.robotVacuum && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-bronze" />
                        Robot Süpürge Uyumlu
                      </span>
                    )}
                    {product.specs.easyClean && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-limestone/80 text-obsidian text-[11px] font-medium">
                        <Check className="w-3.5 h-3.5 text-bronze" />
                        Kolay Temizlenebilir
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Care & Usage Notes */}
            <div className="rounded-2xl bg-limestone/55 border border-obsidian/8 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-obsidian mb-2.5">
                <Info className="w-4 h-4 text-bronze" />
                Kullanım & Bakım Bilgisi
              </div>
              <ul className="space-y-1.5 text-xs text-stone-muted leading-relaxed list-disc pl-4">
                {product.careInstructions.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* Bottom Catalog Inquiry Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.16em] font-semibold hover:bg-bronze transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Bu Ölçü İçin WhatsApp’tan Bilgi Al
              </a>
              <button
                type="button"
                onClick={copySummary}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white border border-obsidian/15 text-xs uppercase tracking-[0.14em] font-medium text-obsidian hover:border-bronze transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Kopyalandı' : 'Kodu Kopyala'}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
