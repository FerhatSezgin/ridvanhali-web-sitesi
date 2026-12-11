import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, MessageCircle, Maximize2, X } from 'lucide-react';
import { InstallationProject, PROJECTS, ProjectCategory } from '../data/projects';
import { siteConfig } from '../data/siteConfig';

export type ProjectTab = 'Tümü' | ProjectCategory;

interface ProjectsSectionProps {
  activeCategory: ProjectTab;
  onChangeCategory: (category: ProjectTab) => void;
}

const CATEGORY_ORDER: ProjectCategory[] = [
  'Cami & Mescid Halısı',
  'Duvardan Duvara & Karo Halı',
  'Çim Halı & Dış Mekân',
  'Merdiven Halı Kaplama',
];

const CATEGORY_TABS: ProjectTab[] = ['Tümü', ...CATEGORY_ORDER];

// Interleave categories so "Tümü" immediately showcases all 4 application types side by side
const INTERLEAVED_PROJECTS: InstallationProject[] = (() => {
  const buckets = CATEGORY_ORDER.map((cat) => PROJECTS.filter((p) => p.category === cat));
  const result: InstallationProject[] = [];
  const maxLen = Math.max(...buckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of buckets) {
      if (bucket[i]) result.push(bucket[i]);
    }
  }
  return result;
})();

export function ProjectsSection({ activeCategory, onChangeCategory }: ProjectsSectionProps) {
  const [visibleCount, setVisibleCount] = useState(4);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'Tümü') return INTERLEAVED_PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const visibleProjects = filtered.slice(0, visibleCount);
  const activeProject: InstallationProject | null =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  useEffect(() => {
    setVisibleCount(4);
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, filtered.length]);

  const discoveryWhatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    'Merhaba Rıdvan Halı, cami halısı / halıfleks / karo halı / merdiven veya çim halı uygulaması için keşif ve bilgi almak istiyorum.'
  )}`;

  return (
    <section
      id="uygulamalar"
      className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto border-t border-obsidian/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <span className="text-[11px] uppercase tracking-[0.24em] text-bronze font-semibold">
            Uygulamalarımız
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-obsidian mt-2 leading-[1.08]">
            Cami, halıfleks, karo ve{' '}
            <span className="italic font-light text-stone-muted">çim halı projelerimiz.</span>
          </h2>
        </div>

        <a
          href={discoveryWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.14em] font-medium hover:bg-bronze transition-colors self-start lg:self-auto shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Keşif & Ölçü İçin Yazın
        </a>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-7">
        {CATEGORY_TABS.map((cat) => {
          const active = activeCategory === cat;
          const count =
            cat === 'Tümü'
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                active
                  ? 'bg-obsidian border-obsidian text-alabaster'
                  : 'bg-white border-obsidian/10 text-obsidian/80 hover:border-bronze'
              }`}
            >
              {cat} <span className="opacity-65 font-mono ml-1">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleProjects.map((project, idx) => (
          <motion.button
            key={project.id}
            type="button"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: (idx % 4) * 0.04 }}
            onClick={() => setLightboxIndex(idx)}
            className="group relative text-left rounded-2xl overflow-hidden bg-limestone border border-obsidian/10 cursor-pointer flex flex-col hover:shadow-[0_18px_38px_rgba(21,20,18,0.09)] transition-all duration-300"
          >
            <div className="relative aspect-3/4 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-obsidian/15 to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-obsidian/70 backdrop-blur-md text-[10px] uppercase tracking-[0.12em] text-champagne">
                  {project.category}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-white group-hover:text-obsidian transition-all">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="absolute bottom-4 inset-x-4 text-white">
                <div className="inline-flex items-center gap-1 text-[11px] text-champagne/95 mb-1">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </div>
                <h3 className="font-serif text-xl leading-snug">{project.title}</h3>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Show More Projects */}
      {visibleCount < filtered.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 8)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border border-obsidian/15 text-xs uppercase tracking-[0.14em] font-semibold text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors cursor-pointer"
          >
            Daha Fazla Uygulama Göster ({filtered.length - visibleCount} proje daha)
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Kapat"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
              }}
              aria-label="Önceki Proje"
              className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center gap-4"
            >
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-white/10"
              />
              <div className="text-center text-white max-w-xl">
                <div className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                  {activeProject.category} · {activeProject.location}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl mt-1">{activeProject.title}</h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1.5">{activeProject.description}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filtered.length);
              }}
              aria-label="Sonraki Proje"
              className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
