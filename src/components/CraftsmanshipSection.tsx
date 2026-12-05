import { motion } from 'framer-motion';
import { Flame, Layers, Scissors, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: Layers,
    stat: '2.000.000’e kadar',
    title: 'Yüksek Nokta Sıklığı',
    desc: 'Milimetrik desen netliği ve uzun yıllar keçeleşmeden formunu koruyan yoğun ilmek mimarisi.',
  },
  {
    icon: Flame,
    stat: '%100 Doğal',
    title: 'Pamuk Taban & Atkı',
    desc: 'Sentetik yapıştırıcı kokusu olmadan nefes alan, yerden ısıtmalı zeminlere tam uyumlu doğal taban.',
  },
  {
    icon: ShieldCheck,
    stat: 'Keçeleşmez',
    title: 'Tozumaz & Robot Dostu',
    desc: 'Tüy ve hav bırakmayan modern iplik yapısıyla temiz hava kalitesi ve robot süpürgelerle zahmetsiz bakım.',
  },
  {
    icon: Scissors,
    stat: 'Yerinde Uygulama',
    title: 'Özel Kesim & Merdiven',
    desc: 'Özel kesim yolluk ve tavşan postunun yanı sıra merdiven halı kaplama, ofis halıfleks ve çim halı uygulamaları.',
  },
];

export function CraftsmanshipSection() {
  return (
    <section id="zanaat" className="bg-obsidian text-alabaster py-24 sm:py-32">
      <div className="max-w-350 mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Macro Craft Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-3xl overflow-hidden border border-white/12 aspect-4/3 relative">
              <img
                src="./images/craft-macro.jpg"
                alt="Rıdvan Halı Dokuma Kalitesi ve Doğal Pamuk Saçak Detayı"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-champagne">DOKU & ZANAAT</div>
                  <div className="font-serif text-2xl sm:text-3xl text-white mt-1">
                    Yakından bakıldığında hissedilen kalite.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy & Pillars */}
          <div className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.26em] text-champagne font-semibold">
              05 / Zanaat & Teknoloji
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-alabaster mt-3 leading-[1.05]">
              Geleneksel dokuma kültürü,{' '}
              <span className="italic font-light text-champagne">modern yaşam standardı.</span>
            </h2>
            <p className="mt-5 text-sm text-white/70 leading-relaxed">
              Rıdvan Halı koleksiyonlarında her iplik cinsi, hav yüksekliği ve taban örgüsü yalnızca
              estetik için değil; uzun ömürlü günlük kullanım, kolay temizlenebilirlik ve sağlıklı ev
              ortamı için titizlikle seçilir.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-white/4 border border-white/10 hover:border-champagne/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className="w-5 h-5 text-champagne" />
                      <span className="font-mono text-[11px] text-champagne/90">{item.stat}</span>
                    </div>
                    <h3 className="font-serif text-xl text-white">{item.title}</h3>
                    <p className="text-xs text-white/60 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

