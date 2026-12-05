import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';

interface CollectionsShowcaseProps {
  onSelectCollection: (collectionId: string) => void;
}

const INITIAL_VISIBLE = 4;

export function CollectionsShowcase({ onSelectCollection }: CollectionsShowcaseProps) {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? COLLECTIONS : COLLECTIONS.slice(0, INITIAL_VISIBLE);

  return (
    <section id="koleksiyonlar" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
            01 / Koleksiyonlar
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-obsidian mt-3 leading-[1.03]">
            Her mekân için <span className="italic font-light text-stone-muted">özgün bir doku.</span>
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="max-w-sm text-sm text-stone-muted leading-relaxed">
            Bir seriyi seçerek <strong className="text-obsidian">146 modeli</strong> katalogda anında
            filtreleyin.
          </p>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-obsidian/15 text-xs uppercase tracking-[0.14em] font-semibold text-obsidian hover:border-bronze hover:text-bronze transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {showAll ? (
              <>
                Daha Az Göster
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Tüm Koleksiyonlar ({COLLECTIONS.length})
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editorial 4-Column Collection Gallery — clean unobstructed covers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {displayed.map((col, idx) => {
          const count = PRODUCTS.filter((p) => p.collectionId === col.id).length;
          return (
            <motion.button
              key={col.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
              onClick={() => {
                onSelectCollection(col.id);
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative text-left rounded-2xl overflow-hidden bg-white border border-obsidian/10 flex flex-col cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:border-bronze/50 hover:shadow-[0_24px_50px_rgba(21,20,18,0.09)]"
            >
              {/* Clean Image — zero top badges so catalog headers never clash */}
              <div className="relative aspect-3/4 w-full overflow-hidden bg-limestone">
                <img
                  src={col.coverImage}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-obsidian/10 to-transparent" />

                {/* Bottom Title Overlay */}
                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <div className="font-mono text-[11px] text-champagne mb-1">
                      {count} Model · {col.highlight}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl leading-none">{col.name}</h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-obsidian transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Clean Footer Strip */}
              <div className="px-5 py-4 bg-white flex items-center justify-between text-[11px]">
                <span className="text-stone-muted truncate pr-2">{col.pileLabel}</span>
                <span className="text-bronze font-semibold uppercase tracking-[0.14em] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  İncele →
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {!showAll && COLLECTIONS.length > INITIAL_VISIBLE && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-limestone/80 hover:bg-obsidian text-obsidian hover:text-alabaster text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
          >
            Diğer {COLLECTIONS.length - INITIAL_VISIBLE} Koleksiyonu Aç
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
