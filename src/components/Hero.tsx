import { motion } from 'framer-motion';
import { ArrowDownRight, Compass, Layers, Ruler } from 'lucide-react';

interface HeroProps {
  onSelectCollection: (collectionId: string) => void;
}

export function Hero({ onSelectCollection }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-[96vh] w-full flex flex-col justify-end overflow-hidden bg-[#151412] text-white"
    >
      {/* Full-bleed editorial background */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          src="/images/hero-salon.jpg"
          alt="Rıdvan Halı Modern Salon Koleksiyonu"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151412] via-[#151412]/45 to-[#151412]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#151412]/70 via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-10 sm:pb-14">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[11px] uppercase tracking-[0.22em] text-white/90 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89B6E]" />
              2026 Dijital Halı Kataloğu
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.98] font-normal tracking-[-0.015em] text-[#F7F5F0]"
            >
              Mekânın dokusunu <br />
              <span className="italic font-light text-[#E4CFAF]">yeniden tanımlayan</span> halılar.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed font-light"
            >
              Rıdvan Halı koleksiyonlarını tüm teknik detaylarıyla inceleyin: standart{' '}
              <span className="text-white font-medium">1,20 m²’den 8,16 m²’ye</span> uzanan
              ölçüler, özel kesme yolluk alternatifleri, hav yüksekliği ve %100 doğal pamuk taban
              kalitesi tek katalogda.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#katalog"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#F7F5F0] text-[#151412] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E4CFAF] transition-colors"
              >
                Kataloğu Keşfet
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#olcu-rehberi"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/25 bg-white/8 backdrop-blur-md text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-white/15 transition-colors"
              >
                <Ruler className="w-4 h-4 text-[#E4CFAF]" />
                m² & Ölçü Hesapla
              </a>
            </motion.div>
          </div>

          {/* Right Quick Collection Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            className="lg:col-span-4 hidden sm:block"
          >
            <div className="rounded-2xl border border-white/15 bg-[#151412]/65 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/60 mb-4">
                <span>Öne Çıkan Seriler</span>
                <span className="font-mono text-[#E4CFAF]">04 Seri</span>
              </div>
              <div className="divide-y divide-white/10">
                {[
                  { id: 'lumina', name: 'Lumina', meta: '11 mm · Rölyef' },
                  { id: 'anatolia', name: 'Anatolia Modern', meta: '10 mm · 1.2M Sıklık' },
                  { id: 'vela', name: 'Vela Bukle', meta: '9 mm · Tozumaz' },
                  { id: 'siena', name: 'Siena Vintage', meta: '8 mm · İpeksi Viskon' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onSelectCollection(c.id);
                      document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 flex items-center justify-between text-left group cursor-pointer"
                  >
                    <span className="font-serif text-lg text-white group-hover:text-[#E4CFAF] transition-colors">
                      {c.name}
                    </span>
                    <span className="flex items-center gap-2 text-xs text-white/60 font-mono">
                      {c.meta}
                      <ArrowDownRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#E4CFAF] transition-all" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Metrics Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-12 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs"
        >
          <div className="flex items-start gap-3">
            <Ruler className="w-4 h-4 text-[#E4CFAF] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-white text-sm">1,20 – 8,16 m²</div>
              <div className="text-white/55 mt-0.5">8 Standart Ölçü & Özel Kesim</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="w-4 h-4 text-[#E4CFAF] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-white text-sm">%100 Pamuk Taban</div>
              <div className="text-white/55 mt-0.5">Yerden Isıtmaya Tam Uyum</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Compass className="w-4 h-4 text-[#E4CFAF] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-white text-sm">1.400.000’e Varan</div>
              <div className="text-white/55 mt-0.5">Yüksek Nokta / m² Sıklığı</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-4 h-4 rounded-full border border-[#E4CFAF]/60 flex items-center justify-center text-[9px] text-[#E4CFAF] shrink-0 mt-0.5">
              ✓
            </span>
            <div>
              <div className="font-mono text-white text-sm">Online Katalog</div>
              <div className="text-white/55 mt-0.5">Üyeliksiz, Hızlı Teknik İnceleme</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

