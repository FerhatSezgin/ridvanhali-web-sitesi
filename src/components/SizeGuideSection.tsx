import { useState } from 'react';
import { ArrowRight, Calculator, Ruler } from 'lucide-react';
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
    note: 'Geniş L koltuklar veya 3’lü + 3’lü + berjer oturma gruplarının ön ayakları halı üzerinde kalacak şekilde yerleşim sağlar.',
  },
  {
    id: 'standart-salon',
    label: 'Standart Salon',
    size: '200 × 290 cm',
    m2: '5,80 m²',
    common: '6 m² Standart Salon',
    sizeClass: '6m2' as const,
    note: 'Türkiye’de en sık tercih edilen salon ölçüsü. Orta sehpa ve oturma grubu arasında dengeli bir çerçeve oluşturur.',
  },
  {
    id: 'oturma',
    label: 'Oturma / Yatak Odası',
    size: '160 × 230 cm',
    m2: '3,68 m²',
    common: '4 m² Oda Halısı',
    sizeClass: '4m2' as const,
    note: 'Kompakt oturma odaları veya çift kişilik yatağın alt 2/3 bölümünü saran modern yatak odası yerleşimi için idealdir.',
  },
  {
    id: 'koridor',
    label: 'Koridor / Yolluk',
    size: '80 × 300 cm / Özel',
    m2: '2,40 m²',
    common: 'Standart & Kesme Yolluk',
    sizeClass: 'yolluk' as const,
    note: 'Koridor genişliğinden her iki yandan 15–20 cm boşluk bırakılması ferah bir mimari görünüm sağlar.',
  },
];

export function SizeGuideSection({ onFilterBySizeClass }: SizeGuideSectionProps) {
  const [activeRoom, setActiveRoom] = useState(ROOM_PRESETS[1]);
  const [calcWidth, setCalcWidth] = useState<number>(200);
  const [calcLength, setCalcLength] = useState<number>(290);

  const calcArea = (calcWidth * calcLength) / 10000;

  // Recommend closest standard size
  const recommendedSize = STANDARD_SIZES.reduce((prev, curr) => {
    const prevDiff = Math.abs(prev.areaM2 - calcArea);
    const currDiff = Math.abs(curr.areaM2 - calcArea);
    return currDiff < prevDiff ? curr : prev;
  }, STANDARD_SIZES[1]);

  return (
    <section
      id="olcu-rehberi"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-[1400px] mx-auto border-t border-[#151412]/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <div>
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#9C7248] font-semibold">
            03 / Ölçü & Metrekare Rehberi
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#151412] mt-3 leading-[1.03]">
            Odanıza en doğru <span className="italic font-light text-[#6E675E]">m² ölçüsünü bulun.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#6E675E] leading-relaxed">
          Halı sektöründe “6 m²” veya “4 m²” olarak anılan standart ölçülerin gerçek santimetre ve
          metrekare karşılıklarını inceleyin ya da kendi alanınızı saniyeler içinde hesaplayın.
        </p>
      </div>

      {/* Top Interactive Split: Architectural Floorplan + Live m² Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-12">
        {/* Left: Visual Floorplan Schematic */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#151412]/10 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {ROOM_PRESETS.map((preset) => {
                const active = activeRoom.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActiveRoom(preset)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#151412] text-[#F7F5F0]'
                        : 'bg-[#F7F5F0] text-[#6E675E] hover:bg-[#ECE7DD] hover:text-[#151412]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Minimal Architectural SVG Floorplan */}
            <div className="rounded-2xl bg-[#F7F5F0] border border-[#151412]/8 p-6 sm:p-8 flex items-center justify-center">
              <svg
                viewBox="0 0 420 230"
                className="w-full max-w-[420px] h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Room outer blueprint grid */}
                <rect
                  x="10"
                  y="10"
                  width="400"
                  height="210"
                  rx="12"
                  stroke="#151412"
                  strokeOpacity="0.14"
                  strokeDasharray="4 4"
                />

                {activeRoom.id === 'koridor' ? (
                  <>
                    {/* Corridor walls */}
                    <line x1="20" y1="55" x2="400" y2="55" stroke="#151412" strokeWidth="2" />
                    <line x1="20" y1="175" x2="400" y2="175" stroke="#151412" strokeWidth="2" />
                    {/* Runner rug */}
                    <rect
                      x="55"
                      y="82"
                      width="310"
                      height="66"
                      rx="4"
                      fill="#9C7248"
                      fillOpacity="0.18"
                      stroke="#9C7248"
                      strokeWidth="1.75"
                    />
                    <text
                      x="210"
                      y="119"
                      textAnchor="middle"
                      fill="#151412"
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      80 × 300 cm · 2,40 m²
                    </text>
                  </>
                ) : (
                  <>
                    {/* Sofa top */}
                    <rect
                      x="110"
                      y="24"
                      width="200"
                      height="36"
                      rx="8"
                      fill="#ECE7DD"
                      stroke="#151412"
                      strokeOpacity="0.35"
                    />
                    {/* Side armchairs */}
                    <rect
                      x="38"
                      y="78"
                      width="42"
                      height="74"
                      rx="8"
                      fill="#ECE7DD"
                      stroke="#151412"
                      strokeOpacity="0.35"
                    />
                    <rect
                      x="340"
                      y="78"
                      width="42"
                      height="74"
                      rx="8"
                      fill="#ECE7DD"
                      stroke="#151412"
                      strokeOpacity="0.35"
                    />
                    {/* Rug area scales dynamically by room preset */}
                    <rect
                      x={activeRoom.id === 'salon' ? 68 : activeRoom.id === 'standart-salon' ? 92 : 118}
                      y={activeRoom.id === 'salon' ? 48 : activeRoom.id === 'standart-salon' ? 58 : 70}
                      width={activeRoom.id === 'salon' ? 284 : activeRoom.id === 'standart-salon' ? 236 : 184}
                      height={activeRoom.id === 'salon' ? 148 : activeRoom.id === 'standart-salon' ? 128 : 106}
                      rx="5"
                      fill="#9C7248"
                      fillOpacity="0.18"
                      stroke="#9C7248"
                      strokeWidth="1.8"
                    />
                    {/* Coffee table */}
                    <rect
                      x="166"
                      y="102"
                      width="88"
                      height="44"
                      rx="6"
                      fill="#FFFFFF"
                      stroke="#151412"
                      strokeOpacity="0.45"
                    />
                    <text
                      x="210"
                      y="128"
                      textAnchor="middle"
                      fill="#151412"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {activeRoom.m2}
                    </text>
                  </>
                )}
              </svg>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#151412]/8">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-semibold text-[#151412]">
                  {activeRoom.size}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECE7DD] font-mono text-xs text-[#9C7248] font-semibold">
                  {activeRoom.m2}
                </span>
              </div>
              <p className="text-xs text-[#6E675E] mt-1.5 max-w-lg leading-relaxed">
                {activeRoom.note}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onFilterBySizeClass(activeRoom.sizeClass);
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#151412] text-[#F7F5F0] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#9C7248] transition-colors shrink-0 cursor-pointer self-start sm:self-center"
            >
              Bu Ölçüdeki Halılar
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Live Custom m² Calculator */}
        <div className="lg:col-span-5 rounded-3xl bg-[#151412] text-[#F7F5F0] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#E4CFAF] text-[11px] uppercase tracking-[0.22em] font-semibold">
              <Calculator className="w-4 h-4" />
              Canlı m² Hesaplayıcı
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl mt-2.5 leading-tight">
              Odanızın ölçüsünü girin, metrekareyi anında görün.
            </h3>

            <div className="mt-7 space-y-5">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-white/70">En (Genişlik)</span>
                  <span className="font-mono text-[#E4CFAF] font-semibold">{calcWidth} cm</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={350}
                  step={10}
                  value={calcWidth}
                  onChange={(e) => setCalcWidth(Number(e.target.value))}
                  className="w-full accent-[#E4CFAF] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-white/70">Boy (Uzunluk)</span>
                  <span className="font-mono text-[#E4CFAF] font-semibold">{calcLength} cm</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={500}
                  step={10}
                  value={calcLength}
                  onChange={(e) => setCalcLength(Number(e.target.value))}
                  className="w-full accent-[#E4CFAF] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Calculated Result Box */}
          <div className="mt-8 pt-6 border-t border-white/15 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-white/60">
                Hesaplanan Alan
              </span>
              <span className="font-mono text-4xl text-[#E4CFAF] font-medium tabular-nums">
                {formatM2(calcArea)}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white/8 border border-white/10">
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/55">
                En Yakın Standart Rıdvan Halı Ölçüsü
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="font-mono text-sm font-semibold text-white">
                  {recommendedSize.label} ({formatM2(recommendedSize.areaM2)})
                </span>
                <span className="text-xs text-[#E4CFAF]">{recommendedSize.commonName}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onFilterBySizeClass(recommendedSize.sizeClass);
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#F7F5F0] text-[#151412] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E4CFAF] transition-colors cursor-pointer"
            >
              Önerilen Ölçüdeki Modelleri Listele
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Complete Standard Turkish Rug Size Table */}
      <div className="rounded-3xl bg-white border border-[#151412]/10 overflow-hidden">
        <div className="px-6 sm:px-8 py-5 border-b border-[#151412]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-4 h-4 text-[#9C7248]" />
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#151412]">
              Standart Halı Ebatları & Metrekare Tablosu
            </h3>
          </div>
          <span className="hidden sm:inline text-xs text-[#6E675E]">
            Filtrelemek için herhangi bir ölçü satırına tıklayın
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#151412]/8 bg-[#F7F5F0]/70 text-[11px] uppercase tracking-[0.16em] text-[#6E675E]">
                <th className="py-3.5 px-6 font-medium">Ölçü (cm)</th>
                <th className="py-3.5 px-6 font-medium">Net Alan (m²)</th>
                <th className="py-3.5 px-6 font-medium">Sektör Karşılığı</th>
                <th className="py-3.5 px-6 font-medium hidden md:table-cell">Önerilen Kullanım</th>
                <th className="py-3.5 px-6 font-medium text-right">Katalog</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#151412]/8 text-sm">
              {STANDARD_SIZES.map((sz) => (
                <tr
                  key={sz.id}
                  onClick={() => {
                    onFilterBySizeClass(sz.sizeClass);
                    document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:bg-[#F7F5F0] transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-6 font-mono font-semibold text-[#151412] tabular-nums whitespace-nowrap">
                    {sz.label}
                  </td>
                  <td className="py-4 px-6 font-mono font-semibold text-[#9C7248] tabular-nums whitespace-nowrap">
                    {formatM2(sz.areaM2)}
                  </td>
                  <td className="py-4 px-6 font-medium text-[#151412] whitespace-nowrap">
                    {sz.commonName}
                  </td>
                  <td className="py-4 px-6 text-xs text-[#6E675E] hidden md:table-cell">
                    {sz.roomFit}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#151412] group-hover:text-[#9C7248] transition-colors whitespace-nowrap">
                      Modelleri Gör
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

