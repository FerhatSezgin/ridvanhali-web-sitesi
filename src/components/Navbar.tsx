import { useEffect, useState } from 'react';
import { Menu, Search, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  onOpenSearch: () => void;
}

const navLinks = [
  { label: 'Koleksiyonlar', href: '#koleksiyonlar' },
  { label: 'Katalog', href: '#katalog' },
  { label: 'Ölçü & m² Rehberi', href: '#olcu-rehberi' },
  { label: 'Uygulamalar', href: '#uygulamalar' },
  { label: 'Showroom', href: '#iletisim' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-alabaster/88 backdrop-blur-xl border-b border-obsidian/10 py-3.5 shadow-[0_8px_30px_rgba(21,20,18,0.04)]'
          : 'bg-linear-to-b from-obsidian/60 via-obsidian/25 to-transparent py-5'
      }`}
    >
      <div className="max-w-350 mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Monogram & Wordmark */}
        <a href="#top" className="group flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-300 ${
              scrolled
                ? 'border-obsidian/20 bg-obsidian text-alabaster'
                : 'border-white/30 bg-white/10 backdrop-blur-md text-white'
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 7h16M4 12h16M4 17h16" />
              <path d="M8 4v16M16 4v16" opacity="0.65" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-serif text-xl sm:text-2xl tracking-[0.18em] font-medium transition-colors ${
                scrolled ? 'text-obsidian' : 'text-white'
              }`}
            >
              {siteConfig.brandName}
            </span>
            <span
              className={`text-[9px] tracking-[0.28em] uppercase mt-1 transition-colors ${
                scrolled ? 'text-stone-muted' : 'text-white/70'
              }`}
            >
              Dijital Katalog
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.16em] font-medium transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-300 ${
                scrolled
                  ? 'text-obsidian/80 hover:text-obsidian after:bg-bronze'
                  : 'text-white/85 hover:text-white after:bg-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions (No login, no cart — pure catalog search + showroom CTA) */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs tracking-wide transition-all cursor-pointer border ${
              scrolled
                ? 'border-obsidian/15 bg-white/80 hover:bg-white text-obsidian'
                : 'border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white'
            }`}
            aria-label="Katalogda Ara"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Model veya m² Ara</span>
            <kbd
              className={`hidden md:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded ${
                scrolled ? 'bg-limestone text-stone-muted' : 'bg-white/15 text-white/80'
              }`}
            >
              ⌘K
            </kbd>
          </button>

          <a
            href="#iletisim"
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all ${
              scrolled
                ? 'bg-obsidian text-alabaster hover:bg-bronze'
                : 'bg-white text-obsidian hover:bg-limestone'
            }`}
          >
            Bilgi Al
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden p-2 rounded-full border transition-colors cursor-pointer ${
              scrolled
                ? 'border-obsidian/15 text-obsidian bg-white/80'
                : 'border-white/25 text-white bg-white/10 backdrop-blur-md'
            }`}
            aria-label="Menüyü Aç"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-alabaster border-b border-obsidian/10 px-6 py-6 shadow-xl">
          <nav className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.16em] font-medium text-obsidian py-2 border-b border-obsidian/8 flex items-center justify-between"
              >
                {item.label}
                <ArrowUpRight className="w-4 h-4 text-bronze" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

