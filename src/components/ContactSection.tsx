import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function ContactSection() {
  const whatsappGeneralUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    'Merhaba Rıdvan Halı, dijital kataloğunuzdaki halı modelleri ve ölçüler hakkında bilgi almak istiyorum.'
  )}`;

  const mapsEmbedUrl =
    'https://maps.google.com/maps?q=Fevzi+%C3%87akmak%2C+%C4%B0stasyon+Cd.+No%3A422%2C+41700+Dar%C4%B1ca%2FKocaeli&t=&z=15&ie=UTF8&iwloc=&output=embed';

  return (
    <footer id="iletisim" className="bg-alabaster border-t border-obsidian/10">
      {/* Showroom & Direct Inquiry Band */}
      <div className="max-w-350 mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
              05 / Showroom & İletişim
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-obsidian mt-3 leading-[1.03]">
              Dokuları yakından <br />
              <span className="italic font-light text-stone-muted">deneyimlemek için bekleriz.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm text-stone-muted leading-relaxed">
              Beğendiğiniz modelin ürün kodunu ve odanızın ölçüsünü bizimle paylaşın; stok, özel
              kesim yolluk, cami veya merdiven halı kaplama hakkında anında bilgi verelim.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-obsidian text-alabaster text-xs uppercase tracking-[0.16em] font-semibold hover:bg-bronze transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp ile İletişime Geç
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-white border border-obsidian/15 text-obsidian text-xs uppercase tracking-[0.16em] font-medium hover:border-bronze transition-colors"
              >
                <Phone className="w-4 h-4 text-bronze" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Showroom Info + Embedded Map Card */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl bg-white border border-obsidian/10 p-7 sm:p-8 space-y-6 shadow-[0_16px_45px_rgba(21,20,18,0.04)]">
              <div className="flex items-center justify-between pb-5 border-b border-obsidian/8">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-bronze font-semibold">
                    Merkez Showroom
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl text-obsidian mt-1">
                    {siteConfig.brandDisplay} Mağaza
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-alabaster text-xs font-medium text-obsidian">
                  {siteConfig.contact.showroomCity}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-bronze shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-stone-muted">Adres</div>
                    <p className="text-obsidian mt-1 leading-relaxed text-xs sm:text-sm">
                      {siteConfig.contact.showroomAddress}
                    </p>
                    <a
                      href={siteConfig.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-bronze hover:text-obsidian transition-colors mt-1.5"
                    >
                      Haritada Yol Tarifi Al
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-bronze shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-stone-muted">
                      Çalışma Saatleri
                    </div>
                    <p className="text-obsidian mt-1 leading-relaxed text-xs sm:text-sm">
                      {siteConfig.contact.workingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-bronze shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-stone-muted">Telefon</div>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-obsidian hover:text-bronze transition-colors mt-1 block font-mono text-xs sm:text-sm"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-bronze shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-stone-muted">
                      WhatsApp Hızlı Destek
                    </div>
                    <a
                      href={whatsappGeneralUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-obsidian hover:text-bronze transition-colors mt-1 inline-flex items-center gap-1 text-xs sm:text-sm font-medium"
                    >
                      Ölçü & Stok Bilgisi Sor
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Clean Embedded Google Map */}
              <div className="rounded-2xl overflow-hidden border border-obsidian/10 h-56 sm:h-64 bg-limestone">
                <iframe
                  title="Rıdvan Halı Darıca Showroom Konumu"
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale-20 contrast-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Architectural Bottom Bar */}
      <div className="border-t border-obsidian/10 bg-limestone/50">
        <div className="max-w-350 mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-muted">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg tracking-[0.18em] text-obsidian font-medium">
              {siteConfig.brandName}
            </span>
            <span>·</span>
            <span>© {new Date().getFullYear()} Tüm hakları saklıdır.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <a href="#koleksiyonlar" className="hover:text-obsidian transition-colors">
              Koleksiyonlar
            </a>
            <a href="#katalog" className="hover:text-obsidian transition-colors">
              Katalog
            </a>
            <a href="#olcu-rehberi" className="hover:text-obsidian transition-colors">
              m² Rehberi
            </a>
            <a href="#uygulamalar" className="hover:text-obsidian transition-colors">
              Uygulamalar
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-obsidian font-medium hover:text-bronze transition-colors"
            >
              Yukarı Çık
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
