import { motion } from 'framer-motion';
import { ArrowDownRight, Award, Layers, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[84vh] sm:min-h-[88vh] w-full flex flex-col justify-end overflow-hidden bg-obsidian text-white"
    >
      {/* Full-bleed editorial background */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.05, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          src="./images/hero-salon.jpg"
          alt="Rıdvan Halı Mağaza ve Koleksiyonları"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/50 to-obsidian/30" />
        <div className="absolute inset-0 bg-linear-to-r from-obsidian/70 via-obsidian/20 to-transparent" />
      </div>

      {/* Main Content — Clean & Focused */}
      <div className="relative z-10 max-w-350 w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-10 sm:pb-14">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[11px] uppercase tracking-[0.2em] text-white/90 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
            Rıdvan Halı · Darıca / Kocaeli
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.02] font-normal tracking-[-0.015em] text-alabaster"
          >
            Eviniz ve mekânlarınız için{' '}
            <span className="italic font-light text-champagne">seçkin halılar.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-5 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed font-light"
          >
            Türkiye’nin önde gelen halı markaları, salon & oda halıları, özel kesim yolluklar ile
            duvardan duvara halıfleks, cami, karo ve çim halı çözümleri tek adreste.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#katalog"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-alabaster text-obsidian text-xs uppercase tracking-[0.16em] font-semibold hover:bg-champagne transition-colors"
            >
              Modelleri İncele
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#markalar"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-white/20 transition-colors"
            >
              Markalarımız
            </a>
          </motion.div>
        </div>

        {/* Simple 3-Item Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-12 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs"
        >
          <div className="flex items-start gap-3">
            <Award className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
            <div>
              <div className="text-white text-sm font-medium">9 Seçkin Halı Markası</div>
              <div className="text-white/60 mt-0.5">Merinos, Dinarsu, Padişah, Pierre Cardin ve daha fazlası</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
            <div>
              <div className="text-white text-sm font-medium">140+ Model & Özel Ölçü</div>
              <div className="text-white/60 mt-0.5">Standart ebatlar, yuvarlak halılar ve kesme yolluklar</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
            <div>
              <div className="text-white text-sm font-medium">Profesyonel Döşeme</div>
              <div className="text-white/60 mt-0.5">Halıfleks, cami halısı, karo halı ve çim halı uygulaması</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
