import { useState } from 'react';
import { ArrowRight, Calculator, ChevronDown, ChevronUp, Ruler } from 'lucide-react';
import { STANDARD_SIZES, RugSize, formatM2 } from '../data/catalog';

interface SizeGuideSectionProps {
  onFilterBySizeClass: (sizeClass: RugSize['sizeClass']) => void;
}

const ROOM_PRESETS = [
  {
    id: 'salon',
    label: 'Büyük Salon',
    size: '240 × 340 cm',
    m2: '8,16 m²',
    common: '8 m² Salon Halısı',
    sizeClass: '8m2' as const,
    note: 'Geniş salonlar ve büyük L koltuk grupları için idealdir.',
  },
  {
    id: 'standart-salon',
    label: 'Standart Salon',
    size: '200 × 290 cm',
    m2: '5,80 m²',
    common: '6 m² Standart Salon',
    sizeClass: '6m2' as const,
    note: 'En sık tercih edilen standart salon ve orta sehpa ölçüsü.',
  },
  {
    id: 'oturma',
    label: 'Oturma / Yatak Odası',
    size: '160 × 230 cm',
    m2: '3,68 m²',
    common: '4 m² Oda Halısı',
    sizeClass: '4m2' as const,
    note: 'Oturma odaları ve çift kişilik yatak odaları için idealdir.',
  },
  {
    id: 'koridor',
    label: 'Koridor / Yolluk',
    size: '80 × 300 cm / Özel',
    m2: '2,40 m²',
    common: 'Standart & Kesme Yolluk',
    sizeClass: 'yolluk' as const,
    note: 'Koridor, antre ve mutfak için standart veya özel kesim yolluklar.',
  },
];

export function SizeGuideSection({ onFilterBySizeClass }: SizeGuideSectionProps) {
  const [calcWidth, setCalcWidth] = useState<number>(200);
  const [calcLength, setCalcLength] = useState<number>(290);
  const [showTable, setShowTable] = useState(false);

  const calcArea = (calcWidth * calcLength) / 10000;

  const recommendedSize = STANDARD_SIZES.reduce((prev, curr) => {
    const prevDiff = Math.abs(prev.areaM2 - calcArea);
    const currDiff = Math.abs(curr.areaM2 - calcArea);
    return currDiff < prevDiff ? curr : prev;
  }, STANDARD_SIZES[1]);

  return (
    <section
      id="olcu-rehberi"
      className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto border-t border-obsidian/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-[11px] uppercase tracking-[0.24em] text-bronze font-semibold">
            Ölçü Rehberi
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-obsidian mt-2 leading-[1.08]">
            Odanıza uygun <span className="italic font-light text-stone-muted">ölçüyü kolayca seçin.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-stone-muted leading-relaxed">
          En çok tercih edilen oda ölçülerine tıklayarak uygun modelleri listeleyin veya kendi
          ölçünüzü hesaplayın.
        </p>
      </div>

      {/* Clean Split: 4 Popular Room Cards + Live m² Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ROOM_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onFilterBySizeClass(preset.sizeClass);
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group text-left rounded-2xl bg-white border border-obsidian/10 hover:border-bronze/60 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(21,20,18,0.06)] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-obsidian">{preset.label}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-limestone font-mono text-[11px] text-bronze font-semibold">
                    {preset.m2}
                  </span>
                </div>
                <div className="font-serif text-2xl sm:text-3xl text-obsidian mt-2">
                  {preset.size}
                </div>
                <p className="text-xs text-stone-muted mt-2 leading-relaxed">{preset.note}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-obsidian/8 flex items-center justify-between text-xs">
                <span className="text-stone-muted">{preset.common}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-bronze group-hover:translate-x-0.5 transition-transform">
                  Gör
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Right: Simple Live m² Calculator */}
        <div className="lg:col-span-5 rounded-2xl bg-obsidian text-alabaster p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-champagne text-[11px] uppercase tracking-[0.2em] font-semibold">
              <Calculator className="w-4 h-4" />
              m² Hesaplayıcı
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl mt-2 leading-snug">
              Ölçünüzü girin, en yakın standardı görün.
            </h3>

            <div className="mt-6 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/70">En (Genişlik)</span>
                  <span className="font-mono text-champagne font-semibold">{calcWidth} cm</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={350}
                  step={10}
                  value={calcWidth}
                  onChange={(e) => setCalcWidth(Number(e.target.value))}
                  className="w-full accent-champagne cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/70">Boy (Uzunluk)</span>
                  <span className="font-mono text-champagne font-semibold">{calcLength} cm</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={500}
                  step={10}
                  value={calcLength}
                  onChange={(e) => setCalcLength(Number(e.target.value))}
                  className="w-full accent-champagne cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-white/65">Hesaplanan Alan</span>
              <span className="font-mono text-3xl text-champagne font-medium tabular-nums">
                {formatM2(calcArea)}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white/8 border border-white/10 flex items-center justify-between gap-2 text-xs">
              <div>
                <div className="text-white/55 text-[11px]">Önerilen Standart Ölçü</div>
                <div className="font-mono font-semibold text-white mt-0.5">
                  {recommendedSize.label} ({formatM2(recommendedSize.areaM2)})
                </div>
              </div>
              <span className="text-champagne text-right">{recommendedSize.commonName}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                onFilterBySizeClass(recommendedSize.sizeClass);
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-alabaster text-obsidian text-xs uppercase tracking-[0.14em] font-semibold hover:bg-champagne transition-colors cursor-pointer"
            >
              Bu Ölçüdeki Modelleri Gör
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Full Size Table */}
      <div className="mt-6">
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-obsidian/12 text-xs font-medium text-obsidian hover:border-bronze transition-colors cursor-pointer"
        >
          <Ruler className="w-3.5 h-3.5 text-bronze" />
          <span>
            {showTable
              ? 'Standart Ebat Tablosunu Gizle'
              : `Tüm Standart Ebat Tablosunu Gör (${STANDARD_SIZES.length} Ölçü)`}
          </span>
          {showTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showTable && (
          <div className="mt-4 rounded-2xl bg-white border border-obsidian/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-obsidian/8 bg-alabaster/70 text-[11px] uppercase tracking-[0.14em] text-stone-muted">
                    <th className="py-3 px-5 font-medium">Ölçü (cm)</th>
                    <th className="py-3 px-5 font-medium">Alan (m²)</th>
                    <th className="py-3 px-5 font-medium">Karşılığı</th>
                    <th className="py-3 px-5 font-medium text-right">Katalog</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-obsidian/8 text-sm">
                  {STANDARD_SIZES.map((sz) => (
                    <tr
                      key={sz.id}
                      onClick={() => {
                        onFilterBySizeClass(sz.sizeClass);
                        document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:bg-alabaster transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-5 font-mono font-semibold text-obsidian tabular-nums whitespace-nowrap">
                        {sz.label}
                      </td>
                      <td className="py-3.5 px-5 font-mono font-semibold text-bronze tabular-nums whitespace-nowrap">
                        {formatM2(sz.areaM2)}
                      </td>
                      <td className="py-3.5 px-5 text-obsidian whitespace-nowrap">
                        {sz.commonName}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-obsidian group-hover:text-bronze transition-colors whitespace-nowrap">
                          Modelleri Gör
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
