import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';

interface CollectionsShowcaseProps {
  onSelectCollection: (collectionId: string) => void;
}

export function CollectionsShowcase({ onSelectCollection }: CollectionsShowcaseProps) {
  return (
    <section id="koleksiyonlar" className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <div>
          <span className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
            01 / Koleksiyonlar
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-obsidian mt-3 leading-[1.03]">
            Her mekân için <span className="italic font-light text-stone-muted">özgün bir doku.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-stone-muted leading-relaxed">
          Tuğra Halı, La Boutique, Rixos Home serilerinden özel kesim tasarım halılara ve tavşan
          postuna kadar <strong className="text-obsidian">12 koleksiyonu</strong> seçerek katalogda anında filtreleyin.
        </p>
      </div>

      {/* Editorial 4-Column Collection Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {COLLECTIONS.map((col, idx) => {
          const count = PRODUCTS.filter((p) => p.collectionId === col.id).length;
          return (
            <motion.button
              key={col.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              onClick={() => {
                onSelectCollection(col.id);
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative text-left rounded-2xl overflow-hidden bg-limestone border border-obsidian/8 flex flex-col cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(21,20,18,0.10)]"
            >
              {/* Image Container */}
              <div className="relative aspect-3/4 w-full overflow-hidden">
                <img
                  src={col.coverImage}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-obsidian/15 to-transparent" />

                {/* Top Pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] uppercase tracking-[0.16em] text-white">
                    {col.highlight}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-obsidian transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Title Overlay */}
                <div className="absolute bottom-5 inset-x-5 text-white">
                  <div className="font-mono text-[11px] text-champagne mb-1">
                    {col.pileLabel} · {count} Model
                  </div>
                  <h3 className="font-serif text-3xl leading-none">{col.name}</h3>
                  <p className="text-xs text-white/75 mt-1.5">{col.subtitle}</p>
                </div>
              </div>

              {/* Technical Footer Strip */}
              <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                <p className="text-xs text-stone-muted leading-relaxed line-clamp-3">
                  {col.description}
                </p>
                <div className="mt-4 pt-3 border-t border-obsidian/8 flex items-center justify-between text-[11px]">
                  <span className="text-obsidian/70 font-medium">{col.yarnShort}</span>
                  <span className="text-bronze font-semibold uppercase tracking-[0.14em] group-hover:translate-x-0.5 transition-transform">
                    Seriyi Gör →
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

