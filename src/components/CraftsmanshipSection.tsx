import { Clock, Layers, MapPin, Scissors } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Layers,
    stat: '2.000.000’e kadar',
    title: 'Yüksek Nokta Sıklığı',
    desc: 'Keçeleşmez akrilik, viskon ve pamuk atkı seçkin dokuma serileri.',
  },
  {
    icon: Scissors,
    stat: 'Özel Form & Ölçü',
    title: 'Kesme Yolluk & Post',
    desc: '160 / 200 cm rulo tavşan postu ve mekâna özel kesim alternatifleri.',
  },
  {
    icon: MapPin,
    stat: 'Anahtar Teslim',
    title: 'Cami, Merdiven & Ofis',
    desc: 'Kendi uzman ekibimizle yerinde keşif, ölçü alımı ve profesyonel montaj.',
  },
  {
    icon: Clock,
    stat: 'Haftanın 7 Günü',
    title: '09:30 – 22:00 Showroom',
    desc: 'Darıca İstasyon Caddesi mağazamızda tüm dokuları yakından inceleyin.',
  },
];

export function CraftsmanshipSection() {
  return (
    <section className="bg-obsidian text-alabaster py-16 sm:py-20">
      <div className="max-w-350 mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between p-6 rounded-2xl bg-white/4 border border-white/10"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-5 h-5 text-champagne" />
                  <span className="font-mono text-[11px] text-champagne">{item.stat}</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-white leading-snug">{item.title}</h3>
                  <p className="text-xs text-white/65 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
