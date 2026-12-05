import { motion } from 'framer-motion';
import { ArrowDownRight, Compass, Layers, Ruler } from 'lucide-react';

interface HeroProps {
  onSelectCollection: (collectionId: string) => void;
}

export function Hero({ onSelectCollection }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-[96vh] w-full flex flex-col justify-end overflow-hidden bg-obsidian text-white"
    >
      {/* Full-bleed editorial background */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          src="./images/hero-salon.jpg"
          alt="Rıdvan Halı Modern Salon Koleksiyonu"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/45 to-obsidian/30" />
        <div className="absolute inset-0 bg-linear-to-r from-obsidian/70 via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-350 w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-10 sm:pb-14">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[11px] uppercase tracking-[0.22em] text-white/90 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
              2026 Dijital Halı Kataloğu
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.98] font-normal tracking-[-0.015em] text-alabaster"
            >
              Mekânın dokusunu <br />
              <span className="italic font-light text-champagne">yeniden tanımlayan</span> halılar.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed font-light"
            >
              Rıdvan Halı’nın <span className="text-white font-medium">12 gerçek koleksiyonu ve 140+ modelini</span>{' '}
              tüm teknik detaylarıyla inceleyin: <span className="text-white font-medium">1,20 m²’den 12,00 m²’ye</span>{' '}
              standart ve yuvarlak ölçüler, özel kesim yolluklar, tavşan postu ile merdiven & çim halı uygulamaları tek katalogda.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#katalog"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-alabaster text-obsidian text-xs uppercase tracking-[0.18em] font-semibold hover:bg-champagne transition-colors"
              >
                Kataloğu Keşfet
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#olcu-rehberi"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/25 bg-white/8 backdrop-blur-md text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-white/15 transition-colors"
              >
                <Ruler className="w-4 h-4 text-champagne" />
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
            <div className="rounded-2xl border border-white/15 bg-obsidian/65 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/60 mb-4">
                <span>Öne Çıkan Seriler</span>
                <span className="font-mono text-champagne">12 Koleksiyon</span>
              </div>
              <div className="divide-y divide-white/10">
                {[
                  { id: 'asena', name: 'Asena', meta: '15 mm · 2.0M Sıklık' },
                  { id: 'monarch', name: 'Monarch', meta: '10 mm · 1.24M Sıklık' },
                  { id: 'bianca', name: 'Bianca', meta: '7 mm · 3.000 gr/m²' },
                  { id: 'nazenin', name: 'Nazenin & Boutique', meta: '19 Modern Desen' },
                  { id: 'ozel-kesim', name: 'Özel Kesim & Yolluk', meta: 'Oval · Deri · Gold' },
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
                    <span className="font-serif text-lg text-white group-hover:text-champagne transition-colors">
                      {c.name}
                    </span>
                    <span className="flex items-center gap-2 text-xs text-white/60 font-mono">
                      {c.meta}
                      <ArrowDownRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-champagne transition-all" />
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
            <Ruler className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-white text-sm">1,20 – 12,00 m²</div>
              <div className="text-white/55 mt-0.5">18 Standart, Yolluk & Yuvarlak Ölçü</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-white text-sm">2.000.000’e Varan</div>
              <div className="text-white/55 mt-0.5">Yüksek Nokta / m² Dokuma Sıklığı</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Compass className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-white text-sm">Cami, Merdiven & Ofis</div>
              <div className="text-white/55 mt-0.5">Karo Halı, Çim Halı & Yerinde Montaj</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-4 h-4 rounded-full border border-champagne/60 flex items-center justify-center text-[9px] text-champagne shrink-0 mt-0.5">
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

