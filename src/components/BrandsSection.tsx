import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { ProjectCategory } from '../data/projects';
import { siteConfig } from '../data/siteConfig';

interface BrandsSectionProps {
  onSelectProjectCategory: (category: ProjectCategory) => void;
}

export const STORE_BRANDS = [
  { name: 'Merinos', style: 'tracking-[0.14em] uppercase font-sans font-semibold' },
  { name: 'Dinarsu', style: 'tracking-[0.16em] uppercase font-sans font-semibold' },
  { name: 'Padişah', style: 'font-serif tracking-[0.04em] text-2xl sm:text-[26px]' },
  { name: 'İpek Halı', style: 'font-serif tracking-[0.04em] text-2xl sm:text-[26px]' },
  { name: 'Bahar Halı', style: 'font-serif tracking-[0.04em] text-2xl sm:text-[26px]' },
  { name: 'Tuğra Halı', style: 'font-serif tracking-[0.04em] text-2xl sm:text-[26px]' },
  { name: 'Gümüşsuyu', style: 'tracking-[0.12em] uppercase font-sans font-semibold' },
  { name: 'Pierre Cardin', style: 'font-serif italic tracking-[0.02em] text-2xl sm:text-[26px]' },
  { name: 'Royal Halı', style: 'tracking-[0.12em] uppercase font-sans font-semibold' },
] as const;

const SPECIAL_GROUPS: {
  title: string;
  desc: string;
  image: string;
  targetCategory: ProjectCategory;
}[] = [
  {
    title: 'Duvardan Duvara Halıfleksler',
    desc: 'Ev, oda, koridor, ofis ve merdivenler için yerinde ölçülü kaplama.',
    image: './images/projects/proj_268.jpg',
    targetCategory: 'Duvardan Duvara & Karo Halı',
  },
  {
    title: 'Cami Halıları',
    desc: 'Saflı ve göbekli, yüksek yoğunluklu yün ve akrilik cami & mescid halıları.',
    image: './images/projects/proj_256.jpg',
    targetCategory: 'Cami & Mescid Halısı',
  },
  {
    title: 'Karo Halılar',
    desc: 'Ofis, plaza ve ticari alanlar için dayanıklı, modüler karo halı çözümleri.',
    image: './images/projects/proj_271.jpg',
    targetCategory: 'Duvardan Duvara & Karo Halı',
  },
  {
    title: 'Çim Halıları',
    desc: 'Balkon, teras, bahçe ve işletme önleri için dört mevsim dekoratif çim halı.',
    image: './images/projects/proj_175.jpg',
    targetCategory: 'Çim Halı & Dış Mekân',
  },
];

export function BrandsSection({ onSelectProjectCategory }: BrandsSectionProps) {
  return (
    <section id="markalar" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-350 mx-auto">
      {/* Part 1: Store Brands */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-bronze font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Mağazamızda Mevcut Markalar
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-obsidian mt-2.5 leading-[1.08]">
            Seçkin markalar <span className="italic font-light text-stone-muted">tek çatı altında.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-stone-muted leading-relaxed">
          Aşağıdaki tüm markaların güncel halı serileri mağazamızda mevcuttur. Aradığınız marka için
          üzerine tıklayıp doğrudan bilgi alabilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {STORE_BRANDS.map((brand) => {
          const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
            `Merhaba Rıdvan Halı, mağazanızda bulunan ${brand.name} modelleri hakkında bilgi almak istiyorum.`
          )}`;
          return (
            <a
              key={brand.name}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl bg-white border border-obsidian/10 hover:border-bronze/60 px-5 py-6 sm:py-7 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(21,20,18,0.06)]"
            >
              <span
                className={`text-lg sm:text-xl text-obsidian group-hover:text-bronze transition-colors ${brand.style}`}
              >
                {brand.name}
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-stone-muted group-hover:text-obsidian transition-colors">
                <MessageCircle className="w-3 h-3 text-bronze" />
                Bilgi & Stok Sor
              </span>
            </a>
          );
        })}
      </div>

      {/* Part 2: Special Carpet & Flooring Groups */}
      <div className="mt-14 pt-12 border-t border-obsidian/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-bronze font-semibold">
              Özel Ürün & Uygulama Gruplarımız
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-obsidian mt-1.5 leading-tight">
              Ev halılarına ek olarak <span className="italic font-light text-stone-muted">profesyonel çözümler.</span>
            </h3>
          </div>
          <a
            href="#uygulamalar"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze hover:text-obsidian transition-colors inline-flex items-center gap-1 self-start sm:self-auto"
          >
            Tüm Uygulamalar
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SPECIAL_GROUPS.map((group) => (
            <button
              key={group.title}
              type="button"
              onClick={() => {
                onSelectProjectCategory(group.targetCategory);
                document.getElementById('uygulamalar')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group text-left rounded-2xl overflow-hidden bg-white border border-obsidian/10 hover:border-bronze/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(21,20,18,0.07)] cursor-pointer flex flex-col"
            >
              <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-limestone">
                <img
                  src={group.image}
                  alt={group.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian/55 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-obsidian flex items-center justify-center group-hover:bg-obsidian group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-xl sm:text-2xl text-obsidian leading-snug group-hover:text-bronze transition-colors">
                    {group.title}
                  </h4>
                  <p className="text-xs text-stone-muted mt-1.5 leading-relaxed">{group.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  Örnekleri Gör →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

