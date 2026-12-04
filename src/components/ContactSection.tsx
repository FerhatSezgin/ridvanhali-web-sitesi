import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function ContactSection() {
  const whatsappGeneralUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    'Merhaba Rıdvan Halı, dijital kataloğunuzdaki halı modelleri ve ölçüler hakkında bilgi almak istiyorum.'
  )}`;

  return (
    <footer id="iletisim" className="bg-[#F7F5F0] border-t border-[#151412]/10">
      {/* Showroom & Direct Inquiry Band */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#9C7248] font-semibold">
              05 / Showroom & İletişim
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#151412] mt-3 leading-[1.03]">
              Dokuları yakından <br />
              <span className="italic font-light text-[#6E675E]">deneyimlemek için bekleriz.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm text-[#6E675E] leading-relaxed">
              Beğendiğiniz modelin ürün kodunu ve odanızın ölçüsünü bizimle paylaşın; stok, özel kesme
              yolluk ve showroom randevusu hakkında anında bilgi verelim.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#151412] text-[#F7F5F0] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#9C7248] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp ile İletişime Geç
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-white border border-[#151412]/15 text-[#151412] text-xs uppercase tracking-[0.16em] font-medium hover:border-[#9C7248] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#9C7248]" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Showroom Info Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#151412]/10 p-7 sm:p-9 space-y-6 shadow-[0_16px_45px_rgba(21,20,18,0.04)]">
              <div className="flex items-center justify-between pb-5 border-b border-[#151412]/8">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#9C7248] font-semibold">
                    Merkez Showroom
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#151412] mt-1">
                    {siteConfig.brandDisplay} Mağaza
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#F7F5F0] text-xs font-medium text-[#151412]">
                  {siteConfig.contact.showroomCity}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9C7248] shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6E675E]">Adres</div>
                    <p className="text-[#151412] mt-1 leading-relaxed text-xs sm:text-sm">
                      {siteConfig.contact.showroomAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#9C7248] shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6E675E]">
                      Çalışma Saatleri
                    </div>
                    <p className="text-[#151412] mt-1 leading-relaxed text-xs sm:text-sm">
                      {siteConfig.contact.workingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9C7248] shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6E675E]">Telefon</div>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-[#151412] hover:text-[#9C7248] transition-colors mt-1 block font-mono text-xs sm:text-sm"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9C7248] shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6E675E]">E-Posta</div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#151412] hover:text-[#9C7248] transition-colors mt-1 block text-xs sm:text-sm"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Architectural Bottom Bar */}
      <div className="border-t border-[#151412]/10 bg-[#ECE7DD]/50">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E675E]">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg tracking-[0.18em] text-[#151412] font-medium">
              {siteConfig.brandName}
            </span>
            <span>·</span>
            <span>© {new Date().getFullYear()} Tüm hakları saklıdır.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#koleksiyonlar" className="hover:text-[#151412] transition-colors">
              Koleksiyonlar
            </a>
            <a href="#katalog" className="hover:text-[#151412] transition-colors">
              Katalog
            </a>
            <a href="#olcu-rehberi" className="hover:text-[#151412] transition-colors">
              m² Rehberi
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[#151412] font-medium hover:text-[#9C7248] transition-colors"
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

