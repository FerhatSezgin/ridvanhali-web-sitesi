export interface RugSize {
  id: string;
  widthCm: number;
  lengthCm: number;
  label: string;
  areaM2: number;
  commonName: string;
  sizeClass: '12m2' | '8m2' | '6m2' | '4m2' | '2-3m2' | 'yolluk' | 'yuvarlak';
  roomFit: string;
}

export interface RugCollection {
  id: string;
  name: string;
  brand?: string;
  subtitle: string;
  description: string;
  coverImage: string;
  pileLabel: string;
  yarnShort: string;
  highlight: string;
}

export type ColorFamily =
  | 'Krem & Bej'
  | 'Gri & Antrasit'
  | 'Siyah & Gold'
  | 'Bordo & Kırmızı'
  | 'Mavi & Lacivert'
  | 'Çok Renkli & Özel';

export type RoomType =
  | 'Salon'
  | 'Oturma Odası'
  | 'Yemek Odası'
  | 'Yatak Odası'
  | 'Koridor / Yolluk'
  | 'Antre'
  | 'Çocuk Odası';

export interface RugProduct {
  id: string;
  code: string;
  name: string;
  collectionId: string;
  collectionName: string;
  tagline: string;
  description: string;
  image: string;
  detailImage: string;
  colorFamily: ColorFamily;
  colors: { name: string; hex: string }[];
  rooms: RoomType[];
  badges: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  specs: {
    yarn: string;
    pileHeightMm: number;
    density: string;
    weightGrM2: number;
    backing: string;
    edge: string;
    underfloorHeating: boolean;
    dustFree: boolean;
    robotVacuum: boolean;
    easyClean: boolean;
    customRunner: boolean;
  };
  availableSizeIds: string[];
  careInstructions: string[];
}

export const STANDARD_SIZES: RugSize[] = [
  {
    id: '300x400',
    widthCm: 300,
    lengthCm: 400,
    label: '300 × 400 cm',
    areaM2: 12.0,
    commonName: '12 m² Büyük Salon / Villa',
    sizeClass: '12m2',
    roomFit: 'Geniş villa salonları, büyük köşe oturma grupları ve 10–12 kişilik yemek alanları için.',
  },
  {
    id: '240x340',
    widthCm: 240,
    lengthCm: 340,
    label: '240 × 340 cm',
    areaM2: 8.16,
    commonName: '8 m² Büyük Salon',
    sizeClass: '8m2',
    roomFit: 'Geniş salonlar, büyük L koltuklar ve 8 kişilik yemek masaları için ideal.',
  },
  {
    id: '200x300',
    widthCm: 200,
    lengthCm: 300,
    label: '200 × 300 cm',
    areaM2: 6.0,
    commonName: '6 m² Tam Salon',
    sizeClass: '6m2',
    roomFit: 'Standart geniş salon oturma grupları ve orta sehpa yerleşimi için tam 6 m² ölçü.',
  },
  {
    id: '200x290',
    widthCm: 200,
    lengthCm: 290,
    label: '200 × 290 cm',
    areaM2: 5.8,
    commonName: '6 m² Standart Salon',
    sizeClass: '6m2',
    roomFit: '3’lü + 2’li koltuk takımı ve orta sehpa yerleşimi için en çok tercih edilen salon ölçüsü.',
  },
  {
    id: '180x250',
    widthCm: 180,
    lengthCm: 250,
    label: '180 × 250 cm',
    areaM2: 4.5,
    commonName: '4,5 m² Geniş Oda',
    sizeClass: '4m2',
    roomFit: 'Orta-geniş oturma odaları ve ferah yatak odaları için dengeli ara ölçü.',
  },
  {
    id: '170x250',
    widthCm: 170,
    lengthCm: 250,
    label: '170 × 250 cm',
    areaM2: 4.25,
    commonName: '4,25 m² Orta Salon',
    sizeClass: '4m2',
    roomFit: 'Kompakt salonlar ve L koltuk önü modern yerleşim için ideal.',
  },
  {
    id: '160x230',
    widthCm: 160,
    lengthCm: 230,
    label: '160 × 230 cm',
    areaM2: 3.68,
    commonName: '4 m² Oturma Odası',
    sizeClass: '4m2',
    roomFit: 'Oturma odaları, kompakt salonlar ve çift kişilik yatak odası ayak ucu için ideal.',
  },
  {
    id: '120x180',
    widthCm: 120,
    lengthCm: 180,
    label: '120 × 180 cm',
    areaM2: 2.16,
    commonName: '2 m² Küçük Oda / Antre',
    sizeClass: '2-3m2',
    roomFit: 'Çalışma odaları, genç odaları, giyinme alanları ve geniş antreler için uygun.',
  },
  {
    id: '100x400',
    widthCm: 100,
    lengthCm: 400,
    label: '100 × 400 cm',
    areaM2: 4.0,
    commonName: 'Ekstra Uzun Geniş Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Uzun ve geniş koridorlar, giriş holleri ve büyük mutfaklar için.',
  },
  {
    id: '100x300',
    widthCm: 100,
    lengthCm: 300,
    label: '100 × 300 cm',
    areaM2: 3.0,
    commonName: 'Geniş Uzun Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Geniş koridorlar, holler ve ada mutfak önü geçiş alanları için ideal.',
  },
  {
    id: '100x200',
    widthCm: 100,
    lengthCm: 200,
    label: '100 × 200 cm',
    areaM2: 2.0,
    commonName: 'Geniş Orta Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Antre girişleri, yatak kenarları ve orta boy mutfak alanları için ideal.',
  },
  {
    id: '80x400',
    widthCm: 80,
    lengthCm: 400,
    label: '80 × 400 cm',
    areaM2: 3.2,
    commonName: 'Ekstra Uzun Standart Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Uzun apartman koridorları ve geniş antre geçişleri için ideal.',
  },
  {
    id: '80x300',
    widthCm: 80,
    lengthCm: 300,
    label: '80 × 300 cm',
    areaM2: 2.4,
    commonName: 'Standart Uzun Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Standart koridorlar ve uzun mutfak tezgah önleri için en popüler yolluk ölçüsü.',
  },
  {
    id: '80x200',
    widthCm: 80,
    lengthCm: 200,
    label: '80 × 200 cm',
    areaM2: 1.6,
    commonName: 'Orta Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Mutfak önü, kısa koridor ve yatak kenarı için pratik ölçü.',
  },
  {
    id: '80x150',
    widthCm: 80,
    lengthCm: 150,
    label: '80 × 150 cm',
    areaM2: 1.2,
    commonName: 'Kısa Yolluk / Yatak Yanı',
    sizeClass: 'yolluk',
    roomFit: 'Yatak yanı takım kullanımı, küçük antreler ve balkon girişleri için pratik ölçü.',
  },
  {
    id: '120x120y',
    widthCm: 120,
    lengthCm: 120,
    label: 'Ø 120 cm Yuvarlak',
    areaM2: 1.13,
    commonName: 'Küçük Yuvarlak Halı',
    sizeClass: 'yuvarlak',
    roomFit: 'Okuma köşesi, yuvarlak sehpa altı ve antre odak noktası için.',
  },
  {
    id: '160x160y',
    widthCm: 160,
    lengthCm: 160,
    label: 'Ø 160 cm Yuvarlak',
    areaM2: 2.01,
    commonName: 'Orta Yuvarlak Halı',
    sizeClass: 'yuvarlak',
    roomFit: '4 kişilik yuvarlak yemek masaları ve oturma köşeleri için ideal.',
  },
  {
    id: '200x200y',
    widthCm: 200,
    lengthCm: 200,
    label: 'Ø 200 cm Yuvarlak',
    areaM2: 3.14,
    commonName: 'Büyük Yuvarlak Halı',
    sizeClass: 'yuvarlak',
    roomFit: 'Geniş yuvarlak yemek masaları ve modern salon orta alanları için.',
  },
];

export const COLLECTIONS: RugCollection[] = [
  {
    id: 'monarch',
    name: 'Monarch',
    brand: 'Tuğra Halı',
    subtitle: 'Saray Zarafeti & Modern Şıklık',
    description:
      '10 mm hav yüksekliği ve 1.240.000 nokta/m² sıklığıyla %100 keçeleşmez akrilikten dokunan, 300×400 cm’ye kadar ebat sunan prestij serisi.',
    coverImage: './images/catalog/img_058.jpg',
    pileLabel: '10 mm · 1.240.000 Sıklık',
    yarnShort: '%100 Akrilik Keçeleşmez',
    highlight: '300×400’e Kadar',
  },
  {
    id: 'asena',
    name: 'Asena',
    brand: 'Tuğra Halı',
    subtitle: '2 Milyon Sıklık & Dolgun Viskon Tuşe',
    description:
      '15 mm dolgun hav yüksekliği ve 2.000.000 dokuma sıklığıyla ipeksi viskon-akrilik karışımından üretilen amiral gemisi koleksiyon.',
    coverImage: './images/catalog/img_094.jpg',
    pileLabel: '15 mm · 2.000.000 Sıklık',
    yarnShort: 'Viskon + Akrilik',
    highlight: 'En Yüksek Sıklık',
  },
  {
    id: 'bianca',
    name: 'Bianca',
    brand: 'Tuğra Halı',
    subtitle: 'Sofistike Modern & Klasik Denge',
    description:
      '7 mm ince zarif dokusu, 3.000 gr/m² yüksek ağırlığı ve 1.600.000 dokuma sıklığıyla yaşam alanlarına lüks bir derinlik katar.',
    coverImage: './images/catalog/img_093.jpg',
    pileLabel: '7 mm · 1.600.000 Sıklık',
    yarnShort: 'Akrilik + Polyester',
    highlight: '3.000 gr/m²',
  },
  {
    id: 'nazenin',
    name: 'Nazenin & Boutique',
    brand: 'La Boutique',
    subtitle: 'Yalın Modern Dokular & Pastel Geçişler',
    description:
      'La Boutique Nazenin, Bonneval ve Antia serileri; ferah fildişi, taş ve pudra tonlarında çağdaş salon ve yatak odası halıları.',
    coverImage: './images/catalog/img_048.jpg',
    pileLabel: '10 mm · Rölyef Doku',
    yarnShort: 'Premium Akrilik & Viskon',
    highlight: '19 Özel Desen',
  },
  {
    id: 'novella-isil',
    name: 'Novella & Işıl',
    brand: 'Tuğra Halı',
    subtitle: 'Yumuşak Renk Geçişleri & Ferahlık',
    description:
      'Novella’nın 7 mm viskon ışıltısı ile Işıl serisinin 10 mm %100 keçeleşmez akrilik konforunu bir araya getiren modern klasik seçki.',
    coverImage: './images/catalog/img_061.jpg',
    pileLabel: '7–10 mm · 1.2M’ye Varan',
    yarnShort: 'Akrilik & Viskon',
    highlight: 'Keçeleşmez Seri',
  },
  {
    id: 'oyku',
    name: 'Öykü',
    brand: 'Tuğra Halı',
    subtitle: 'Geleneksel Çizgiler & Modern Yorum',
    description:
      '9 mm hav yüksekliği ve %100 keçeleşmez akrilik yapısıyla evin her köşesine sakin bir şıklık katan 8 farklı desen.',
    coverImage: './images/catalog/img_056.jpg',
    pileLabel: '9 mm · 740.000 Sıklık',
    yarnShort: '%100 Akrilik Keçeleşmez',
    highlight: '8 Desen Seçeneği',
  },
  {
    id: 'tugra-klasik',
    name: 'Supernova, Tuana & Victoria',
    brand: 'Tuğra Halı',
    subtitle: 'Modern Salon, Memlük & Arven Seçkisi',
    description:
      'Tuğra Halı’nın en çok tercih edilen Supernova, Tuana, Victoria, Memlük ve Arven koleksiyonları tek başlık altında.',
    coverImage: './images/catalog/img_064.jpg',
    pileLabel: '8–11 mm · Özel Dokuma',
    yarnShort: 'Akrilik & Viskon Karışım',
    highlight: '18 Popüler Model',
  },
  {
    id: 'enzo',
    name: 'Enzo',
    brand: 'Rixos Home',
    subtitle: 'Doğal Keten / Sisal Görünümlü Düz Dokuma',
    description:
      'Minimalist bordürlü ve çizgili modern düz dokuma seri. Standart ve uzun yollukların yanı sıra 120/160/200 cm yuvarlak seçenekleriyle.',
    coverImage: './images/catalog/img_128.jpg',
    pileLabel: '6 mm · Düz Dokuma',
    yarnShort: 'Kolay Temizlenir Dokuma',
    highlight: 'Yuvarlak Ebatlı',
  },
  {
    id: 'matrix',
    name: 'Matrix Kaymaz Taban',
    brand: 'Tuğra Halı',
    subtitle: 'Fütüristik Çizgiler & Kaymaz Taban Konforu',
    description:
      '1.300 gr/m² hafif ve pratik yapısı, kaymaz tabanı ve 400 cm’ye varan uzun yolluk ile yuvarlak ölçü seçenekleriyle günlük kullanım dostu.',
    coverImage: './images/catalog/img_136.jpg',
    pileLabel: '5 mm · Kaymaz Taban',
    yarnShort: '%100 Polyester',
    highlight: 'Kaymaz & Hafif',
  },
  {
    id: 'anadolu',
    name: 'Anadolu & Etnik',
    brand: 'Tuğra Halı',
    subtitle: 'Ahlat, Kütahya, Semerkand & Mervan',
    description:
      'Anadolu’nun köklü kilim ve dokuma geleneğini yüksek ilmek sıklığı ve pamuk atkı kalitesiyle yaşam alanlarına taşıyan otantik seriler.',
    coverImage: './images/catalog/img_145.jpg',
    pileLabel: '6 mm · 1.97M’ye Varan',
    yarnShort: 'Pamuk & Polyester Dokuma',
    highlight: 'Otantik Miras',
  },
  {
    id: 'ozel-kesim',
    name: 'Özel Kesim Tasarım & Yolluk',
    brand: 'Rıdvan Halı Showroom',
    subtitle: 'Oval, Dilimli, Deri Post & Figürlü Kesimler',
    description:
      'Showroom özel seçkisi: lazer kesim deri/post halılar, dilimli modern oval salon halıları ve gold detaylı koridor yollukları.',
    coverImage: './images/catalog/img_018.jpg',
    pileLabel: 'Özel Kesim & Form',
    yarnShort: 'Lazer Kesim / Özel Dokuma',
    highlight: 'Showroom Özel',
  },
  {
    id: 'pelus-post',
    name: 'Tavşan Postu & Peluş',
    brand: 'Özel Rulo Kesim',
    subtitle: 'Zümrüt, Bubble, Class & Tavşan Postu',
    description:
      '160’lık ve 200’lük rulo seçenekleriyle post, bulut, kare, oval ve yuvarlak özel kesim yapılan yumuşak dokulu peluş seriler.',
    coverImage: './images/catalog/img_156.jpg',
    pileLabel: 'Yumuşak Peluş / Bubble',
    yarnShort: 'Tavşan Tüyü & Peluş',
    highlight: 'Özel Form Kesim',
  },
];

// Helper to build consistent series entries cleanly
const CARE_ACRYLIC = [
  'Elektrik süpürgesinin fırçasız ucu ile düzenli olarak hav yönünde süpürünüz.',
  'Leke oluştuğunda bastırarak tampon yapınız; ağartıcı kimyasal kullanmayınız.',
  'Profesyonel halı yıkama hizmeti ile uzun yıllar ilk günkü formunu korur.',
];

const CARE_FLAT = [
  'Hafif ve ince yapısı sayesinde robot süpürge ve günlük temizlik için son derece pratiktir.',
  'Nemli mikrofiber bez ve ılık su ile kolayca silinebilir.',
  'Doğrudan uzun süreli güneş ışığından koruyarak renk canlılığını uzatabilirsiniz.',
];

const CARE_PLUSH = [
  'Yumuşak peluş dokusunu korumak için düşük emiş gücünde ve fırçasız başlıkla süpürünüz.',
  'İstenilen ebatta (post, bulut, kare, oval veya yuvarlak) özel kesim siparişi verilebilir.',
  'Çırpma veya sert fırçalama yapmadan hassas temizlik uygulanması önerilir.',
];

type SeriesItemInput = {
  img: number;
  code: string;
  name: string;
  colorFamily: ColorFamily;
  colors: { name: string; hex: string }[];
  rooms?: RoomType[];
  tagline?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  detailImg?: string;
};

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function buildSeries(
  collectionId: string,
  collectionName: string,
  defaults: {
    tagline: string;
    description: string;
    rooms: RoomType[];
    badges: string[];
    specs: RugProduct['specs'];
    availableSizeIds: string[];
    careInstructions: string[];
    detailImage?: string;
  },
  items: SeriesItemInput[]
): RugProduct[] {
  return items.map((item) => ({
    id: `${collectionId}-${item.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${item.img}`,
    code: item.code,
    name: item.name,
    collectionId,
    collectionName,
    tagline: item.tagline ?? defaults.tagline,
    description: defaults.description,
    image: `./images/catalog/img_${pad3(item.img)}.jpg`,
    detailImage: item.detailImg ?? defaults.detailImage ?? './images/craft-macro.jpg',
    colorFamily: item.colorFamily,
    colors: item.colors,
    rooms: item.rooms ?? defaults.rooms,
    badges: defaults.badges,
    isNew: item.isNew,
    isFeatured: item.isFeatured,
    specs: defaults.specs,
    availableSizeIds: defaults.availableSizeIds,
    careInstructions: defaults.careInstructions,
  }));
}

const C_CREAM = [
  { name: 'Krem', hex: '#EDE7DC' },
  { name: 'Vizon Bej', hex: '#C7B8A5' },
];
const C_GREY = [
  { name: 'Gümüş Gri', hex: '#C5C3BE' },
  { name: 'Antrasit', hex: '#4B4B4A' },
];
const C_BLUE = [
  { name: 'Krem', hex: '#EBE6DC' },
  { name: 'İndigo Mavi', hex: '#5D7088' },
];
const C_RED = [
  { name: 'Anadolu Kırmızısı', hex: '#A12A2F' },
  { name: 'Lacivert', hex: '#28364A' },
  { name: 'Krem', hex: '#E9E0D1' },
];
const C_BLACK_GOLD = [
  { name: 'Siyah', hex: '#1C1B1A' },
  { name: 'Altın Gold', hex: '#C6A05B' },
  { name: 'Krem', hex: '#ECE5D8' },
];
const C_ROSE_BEIGE = [
  { name: 'Pudra Gül', hex: '#C89B8F' },
  { name: 'Fildişi', hex: '#EFEAE0' },
];

export const PRODUCTS: RugProduct[] = [
  // 1. MONARCH (Tuğra Halı) — 6 models
  ...buildSeries(
    'monarch',
    'Monarch',
    {
      tagline: 'Evinizde saray zarafeti ve modern şıklık bir arada',
      description:
        'Tuğra Halı Monarch serisi; 10 mm hav yüksekliği, 1.240.000 nokta/m² dokuma sıklığı ve %100 keçeleşmez akrilik ipliğiyle hem geniş salonlarda hem de uzun koridorlarda uzun ömürlü şıklık sunar.',
      rooms: ['Salon', 'Oturma Odası', 'Yatak Odası', 'Koridor / Yolluk'],
      badges: ['1.24M Sıklık', '%100 Akrilik Keçeleşmez', '300×400 Mevcut'],
      specs: {
        yarn: '%100 Akrilik (Keçeleşmez)',
        pileHeightMm: 10,
        density: '1.240.000 nokta / m²',
        weightGrM2: 2700,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'Kendinden İnce Saçak',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: [
        '300x400',
        '240x340',
        '200x290',
        '170x250',
        '160x230',
        '120x180',
        '100x300',
        '100x200',
        '80x300',
        '80x150',
      ],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 58, code: 'MO04', name: 'Monarch MO04', colorFamily: 'Gri & Antrasit', colors: C_GREY, isFeatured: true, isNew: true },
      { img: 60, code: 'MO06', name: 'Monarch MO06', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true },
      { img: 70, code: 'MO05', name: 'Monarch MO05', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 87, code: 'MO02', name: 'Monarch MO02', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 90, code: 'MO03', name: 'Monarch MO03', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 126, code: 'MO01', name: 'Monarch MO01', colorFamily: 'Gri & Antrasit', colors: C_GREY },
    ]
  ),

  // 2. ASENA (Tuğra Halı) — 5 models
  ...buildSeries(
    'asena',
    'Asena',
    {
      tagline: '15 mm dolgun hav ve 2.000.000 dokuma sıklığıyla üst düzey konfor',
      description:
        'Modern ve şık tasarımıyla yaşam alanlarınıza estetik bir dokunuş katan Asena serisi; 2.000.000 nokta/m² üstün sıklığı ve Viskon + Akrilik iplik karışımıyla eşsiz bir yumuşaklık sunar.',
      rooms: ['Salon', 'Oturma Odası', 'Yatak Odası', 'Koridor / Yolluk'],
      badges: ['2.000.000 Sıklık', '15 mm Dolgun Hav', 'Viskon + Akrilik'],
      specs: {
        yarn: 'Viskon + Akrilik',
        pileHeightMm: 15,
        density: '2.000.000 nokta / m²',
        weightGrM2: 3100,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'İnce Saçaklı',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: [
        '300x400',
        '240x340',
        '200x300',
        '160x230',
        '120x180',
        '100x300',
        '100x200',
        '80x300',
        '80x150',
      ],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 94, code: 'ASN05', name: 'Asena ASN05', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true, isNew: true },
      { img: 95, code: 'ASN04', name: 'Asena ASN04', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 96, code: 'ASN02', name: 'Asena ASN02', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 104, code: 'ASN03', name: 'Asena ASN03', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 105, code: 'ASN01', name: 'Asena ASN01', colorFamily: 'Gri & Antrasit', colors: C_GREY },
    ]
  ),

  // 3. BIANCA (Tuğra Halı) — 9 models
  ...buildSeries(
    'bianca',
    'Bianca',
    {
      tagline: 'Modern ve klasik çizgileri 3.000 gr/m² ağırlıkta buluşturan sofistike seri',
      description:
        'Bianca serisi; 7 mm ince ama son derece sıkı (1.600.000 nokta/m²) dokusu ve 3.000 gr/m² ağırlığıyla yerden kaymayan, tok duruşlu lüks bir salon deneyimi sunar.',
      rooms: ['Salon', 'Oturma Odası', 'Yemek Odası', 'Koridor / Yolluk'],
      badges: ['3.000 gr/m²', '1.6M Sıklık', '7 mm İnce Doku'],
      specs: {
        yarn: 'Akrilik + Polyester',
        pileHeightMm: 7,
        density: '1.600.000 nokta / m²',
        weightGrM2: 3000,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'İnce Saçaklı',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['300x400', '240x340', '200x290', '160x230', '120x180', '80x300', '80x150'],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 93, code: 'BC05', name: 'Bianca BC05', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true, isNew: true },
      { img: 116, code: 'BC01', name: 'Bianca BC01', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 112, code: 'BC02', name: 'Bianca BC02', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 97, code: 'BC03', name: 'Bianca BC03', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 106, code: 'BC04', name: 'Bianca BC04', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 113, code: 'BC06', name: 'Bianca BC06', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 99, code: 'BC07', name: 'Bianca BC07', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 103, code: 'BC08', name: 'Bianca BC08', colorFamily: 'Mavi & Lacivert', colors: C_BLUE },
      { img: 102, code: 'BC09', name: 'Bianca BC09', colorFamily: 'Mavi & Lacivert', colors: C_BLUE },
    ]
  ),

  // 4. NAZENİN & LA BOUTIQUE (Nazenin 14 + Bonneval 4 + Antia 1 = 19 models)
  ...buildSeries(
    'nazenin',
    'Nazenin & Boutique',
    {
      tagline: 'La Boutique Nazenin — Modern fildişi ve taş tonlarında rölyef zerafeti',
      description:
        'La Boutique Nazenin koleksiyonu; yalın çizgileri, kabartmalı modern dokusu ve 120×180 cm’den 300×400 cm’ye uzanan ebatlarıyla ferah yaşam alanları oluşturur.',
      rooms: ['Salon', 'Oturma Odası', 'Yatak Odası'],
      badges: ['La Boutique', 'Rölyef Doku', '300×400 Mevcut'],
      detailImage: './images/catalog/img_055.jpg',
      specs: {
        yarn: 'Premium Akrilik & Viskon',
        pileHeightMm: 10,
        density: '1.000.000 nokta / m²',
        weightGrM2: 2650,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'İnce Saçaklı',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: false,
      },
      availableSizeIds: ['300x400', '240x340', '200x290', '160x230', '120x180'],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 48, code: '1954', name: 'Nazenin 1954', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true, isNew: true },
      { img: 49, code: '1941', name: 'Nazenin 1941', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 117, code: '1943', name: 'Nazenin 1943', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 118, code: '1944', name: 'Nazenin 1944', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 119, code: '1945', name: 'Nazenin 1945', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 120, code: '1951', name: 'Nazenin 1951', colorFamily: 'Mavi & Lacivert', colors: C_BLUE },
      { img: 121, code: '1952', name: 'Nazenin 1952', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 122, code: '1953', name: 'Nazenin 1953', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 57, code: '1955', name: 'Nazenin 1955', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 50, code: '1956', name: 'Nazenin 1956', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 51, code: '1957', name: 'Nazenin 1957', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 52, code: '1958', name: 'Nazenin 1958', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 53, code: '1959', name: 'Nazenin 1959', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 54, code: '1960', name: 'Nazenin 1960', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 100, code: 'BV03', name: 'Bonneval BV03', colorFamily: 'Mavi & Lacivert', colors: C_BLUE, tagline: 'La Boutique Bonneval — Mavi ve taş eskitme modern doku' },
      { img: 110, code: 'BV01', name: 'Bonneval BV01', colorFamily: 'Gri & Antrasit', colors: C_GREY, tagline: 'La Boutique Bonneval — Yumuşak gri vintage geçiş' },
      { img: 107, code: 'BV02', name: 'Bonneval BV02', colorFamily: 'Krem & Bej', colors: C_CREAM, tagline: 'La Boutique Bonneval — Sıcak bej & keten görünümü' },
      { img: 109, code: 'BV05', name: 'Bonneval BV05', colorFamily: 'Mavi & Lacivert', colors: C_BLUE, tagline: 'La Boutique Bonneval — Modern çizgili indigo dokuma' },
      { img: 154, code: 'AA06', name: 'Antia AA06', colorFamily: 'Krem & Bej', colors: C_ROSE_BEIGE, detailImg: './images/catalog/img_150.jpg', tagline: 'La Boutique Antia — İnce pastel eskitme zarafeti' },
    ]
  ),

  // 5. NOVELLA & IŞIL (Tuğra Halı) — 13 models
  ...buildSeries(
    'novella-isil',
    'Novella & Işıl',
    {
      tagline: 'Novella — 7 mm ipeksi Akrilik+Viskon, 1.219.000 nokta sıklık',
      description:
        'Novella koleksiyonu; estetik tasarımı, yumuşak renk tonları ve 1.219.000 dokuma sıklığıyla modern ve klasik detayları kusursuzca harmanlar.',
      rooms: ['Salon', 'Oturma Odası', 'Yatak Odası', 'Koridor / Yolluk'],
      badges: ['1.219.000 Sıklık', 'Akrilik + Viskon', '7 mm İnce Hav'],
      specs: {
        yarn: 'Akrilik + Viskon',
        pileHeightMm: 7,
        density: '1.219.000 nokta / m²',
        weightGrM2: 2450,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'Doğal Pamuk Saçak',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['240x340', '200x290', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 61, code: 'NV03', name: 'Novella NV03', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true },
      { img: 74, code: 'NV01', name: 'Novella NV01', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 78, code: 'NV02', name: 'Novella NV02', colorFamily: 'Krem & Bej', colors: C_ROSE_BEIGE },
      { img: 86, code: 'NV04', name: 'Novella NV04', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 62, code: 'NV05', name: 'Novella NV05', colorFamily: 'Krem & Bej', colors: C_CREAM },
    ]
  ),
  ...buildSeries(
    'novella-isil',
    'Novella & Işıl',
    {
      tagline: 'Işıl Serisi — 10 mm %100 keçeleşmez akrilik, 2.640 gr/m²',
      description:
        'Yaşam alanlarınıza zarafet ve ferahlık katmak için tasarlanan Işıl Serisi; 2.640 gr/m² ağırlık, 820.000 dokuma sıklığı ve %100 keçeleşmez akrilik kalitesiyle üretilmiştir.',
      rooms: ['Salon', 'Oturma Odası', 'Koridor / Yolluk', 'Antre'],
      badges: ['2.640 gr/m²', '%100 Akrilik Keçeleşmez', '10 mm Hav'],
      specs: {
        yarn: '%100 Akrilik (Keçeleşmez)',
        pileHeightMm: 10,
        density: '820.000 nokta / m²',
        weightGrM2: 2640,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'Doğal Pamuk Saçak',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['240x340', '200x290', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 63, code: 'IL07', name: 'Işıl IL07', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 84, code: 'IL01', name: 'Işıl IL01', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 75, code: 'IL02', name: 'Işıl IL02', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 65, code: 'IL03', name: 'Işıl IL03', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 69, code: 'IL04', name: 'Işıl IL04', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 82, code: 'IL05', name: 'Işıl IL05', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 67, code: 'IL06', name: 'Işıl IL06', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 71, code: 'IL08', name: 'Işıl IL08', colorFamily: 'Gri & Antrasit', colors: C_GREY },
    ]
  ),

  // 6. ÖYKÜ (Tuğra Halı) — 8 models
  ...buildSeries(
    'oyku',
    'Öykü',
    {
      tagline: 'Geleneksel çizgilerin modern tasarım anlayışıyla buluştuğu seçki',
      description:
        'Evinizin her köşesine estetik bir dokunuş katmak için tasarlanan Öykü koleksiyonu; 9 mm hav yüksekliği, 740.000 sıklık ve %100 keçeleşmez akrilik yapısıyla uzun ömürlüdür.',
      rooms: ['Salon', 'Oturma Odası', 'Yatak Odası', 'Koridor / Yolluk'],
      badges: ['9 mm Hav', '%100 Akrilik Keçeleşmez', '180×250 Mevcut'],
      specs: {
        yarn: '%100 Akrilik (Keçeleşmez)',
        pileHeightMm: 9,
        density: '740.000 nokta / m²',
        weightGrM2: 2400,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'İnce Saçaklı',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['240x340', '200x290', '180x250', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 56, code: 'OK01', name: 'Öykü OK01', colorFamily: 'Gri & Antrasit', colors: C_GREY, isFeatured: true },
      { img: 66, code: 'OK02', name: 'Öykü OK02', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 81, code: 'OK03', name: 'Öykü OK03', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 77, code: 'OK04', name: 'Öykü OK04', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 83, code: 'OK05', name: 'Öykü OK05', colorFamily: 'Krem & Bej', colors: C_ROSE_BEIGE },
      { img: 88, code: 'OK06', name: 'Öykü OK06', colorFamily: 'Krem & Bej', colors: C_ROSE_BEIGE },
      { img: 79, code: 'OK07', name: 'Öykü OK07', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 76, code: 'OK08', name: 'Öykü OK08', colorFamily: 'Krem & Bej', colors: C_CREAM },
    ]
  ),

  // 7. SUPERNOVA, TUANA, VICTORIA, MEMLÜK & ARVEN (Tuğra Halı) — 18 models
  ...buildSeries(
    'tugra-klasik',
    'Supernova, Tuana & Victoria',
    {
      tagline: 'Tuğra Halı seçkin modern ve klasik salon koleksiyonları',
      description:
        'Supernova’nın soyut mermer geçişleri, Tuana’nın rölyef madalyonları, Victoria’nın yalın beyaz dokusu, Memlük’ün zamansız göbek desenleri ve Arven’in sıcak tonları.',
      rooms: ['Salon', 'Oturma Odası', 'Yatak Odası', 'Koridor / Yolluk'],
      badges: ['Tuğra Halı', '300×400 Mevcut', 'Tozumaz'],
      specs: {
        yarn: 'Premium Akrilik & Viskon',
        pileHeightMm: 10,
        density: '1.000.000 nokta / m²',
        weightGrM2: 2650,
        backing: '%100 Doğal Pamuk Taban',
        edge: 'İnce Saçaklı',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['300x400', '240x340', '200x290', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
      careInstructions: CARE_ACRYLIC,
    },
    [
      { img: 59, code: 'SP01', name: 'Supernova SP01', colorFamily: 'Gri & Antrasit', colors: C_GREY, detailImg: './images/catalog/img_073.jpg', tagline: 'Supernova — Soyut modern gri & taş geçişi' },
      { img: 68, code: 'SP02', name: 'Supernova SP02', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_073.jpg', tagline: 'Supernova — Sıcak krem & bronz soyut doku' },
      { img: 72, code: 'SP03', name: 'Supernova SP03', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_073.jpg', tagline: 'Supernova — Ferah fildişi modern yüzey' },
      { img: 89, code: 'SP04', name: 'Supernova SP04', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_073.jpg', tagline: 'Supernova — Sade kırık beyaz salon halısı' },
      { img: 80, code: 'TA01', name: 'Tuana TA01', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_085.jpg', tagline: 'Tuana — Zarif krem bordürlü rölyef doku' },
      { img: 64, code: 'TA02', name: 'Tuana TA02', colorFamily: 'Gri & Antrasit', colors: C_GREY, detailImg: './images/catalog/img_085.jpg', isFeatured: true, tagline: 'Tuana — Gümüş gri kabartmalı madalyon' },
      { img: 91, code: 'TA04', name: 'Tuana TA04', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_085.jpg', tagline: 'Tuana — Çiçek motifli açık fildişi seri' },
      { img: 123, code: 'VC01', name: 'Victoria VC01', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_092.jpg', tagline: 'Victoria — Minimalist çizgi bordürlü fildişi' },
      { img: 124, code: 'VC02', name: 'Victoria VC02', colorFamily: 'Gri & Antrasit', colors: C_GREY, detailImg: './images/catalog/img_092.jpg', tagline: 'Victoria — Antrasit çerçeveli modern yalın seri' },
      { img: 125, code: 'VC03', name: 'Victoria VC03', colorFamily: 'Krem & Bej', colors: C_CREAM, detailImg: './images/catalog/img_092.jpg', tagline: 'Victoria — Saf krem dokulu minimalist tasarım' },
      { img: 98, code: '1461', name: 'Memlük 1461', colorFamily: 'Krem & Bej', colors: C_CREAM, tagline: 'Memlük — Altın bej klasik sekizgen madalyon' },
      { img: 114, code: '1462', name: 'Memlük 1462', colorFamily: 'Mavi & Lacivert', colors: C_BLUE, tagline: 'Memlük — Füme mavi & fildişi klasik göbek' },
      { img: 108, code: '1463', name: 'Memlük 1463', colorFamily: 'Gri & Antrasit', colors: C_GREY, tagline: 'Memlük — İnci grisi zarif klasik motif' },
      { img: 115, code: '1464', name: 'Memlük 1464', colorFamily: 'Bordo & Kırmızı', colors: C_ROSE_BEIGE, tagline: 'Memlük — Kiremit gül & krem klasik zarafet' },
      { img: 101, code: '1465', name: 'Memlük 1465', colorFamily: 'Mavi & Lacivert', colors: C_BLUE, tagline: 'Memlük — Buz mavisi & gümüş madalyon' },
      { img: 111, code: '1466', name: 'Memlük 1466', colorFamily: 'Bordo & Kırmızı', colors: C_ROSE_BEIGE, tagline: 'Memlük — Antrasit & bordo detaylı klasik seri' },
      { img: 153, code: 'AV04', name: 'Arven AV04', colorFamily: 'Krem & Bej', colors: C_CREAM, tagline: 'Arven — Yumuşak eskitme modern salon dokusu' },
      { img: 151, code: 'AV05', name: 'Arven AV05', colorFamily: 'Krem & Bej', colors: C_ROSE_BEIGE, tagline: 'Arven — Sıcak toprak & krem çağdaş motif' },
    ]
  ),

  // 8. ENZO (Rixos Home) — 9 models
  ...buildSeries(
    'enzo',
    'Enzo',
    {
      tagline: 'Rixos Home Enzo — Doğal keten/sisal görünümlü düz dokuma + yuvarlak ebatlar',
      description:
        'Rixos Home Enzo koleksiyonu; minimalist çerçeve ve çizgi dokusuyla mutfak, yemek odası, koridor ve modern salonlarda zahmetsiz temizlik sunar. 400 cm yolluk ve yuvarlak seçenekleri mevcuttur.',
      rooms: ['Yemek Odası', 'Salon', 'Koridor / Yolluk', 'Antre', 'Oturma Odası'],
      badges: ['Rixos Home', 'Yuvarlak Ebatlı', 'Robot Süpürge Dostu'],
      specs: {
        yarn: 'Özel Düz Dokuma İplik (Sisal/Keten Efektli)',
        pileHeightMm: 6,
        density: 'Sıkı Düz Dokuma',
        weightGrM2: 1850,
        backing: 'Dokuma Taban',
        edge: 'Temiz Şerit Bordür',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: [
        '200x290',
        '160x230',
        '120x180',
        '100x400',
        '100x300',
        '100x200',
        '80x400',
        '80x300',
        '80x200',
        '80x150',
        '200x200y',
        '160x160y',
        '120x120y',
      ],
      careInstructions: CARE_FLAT,
    },
    [
      { img: 128, code: 'EZ08', name: 'Enzo EZ08', colorFamily: 'Gri & Antrasit', colors: C_GREY, isFeatured: true, isNew: true },
      { img: 135, code: 'EZ01', name: 'Enzo EZ01', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 134, code: 'EZ02', name: 'Enzo EZ02', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 129, code: 'EZ03', name: 'Enzo EZ03', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 137, code: 'EZ05', name: 'Enzo EZ05', colorFamily: 'Siyah & Gold', colors: [{ name: 'Siyah', hex: '#1B1B1B' }, { name: 'Beyaz Bordür', hex: '#F2EFEA' }] },
      { img: 132, code: 'EZ06', name: 'Enzo EZ06', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 133, code: 'EZ07', name: 'Enzo EZ07', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 130, code: 'EZ09', name: 'Enzo EZ09', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 131, code: 'EZ10', name: 'Enzo EZ10', colorFamily: 'Krem & Bej', colors: C_CREAM },
    ]
  ),

  // 9. MATRIX (Tuğra Halı — Kaymaz Taban) — 9 models
  ...buildSeries(
    'matrix',
    'Matrix Kaymaz Taban',
    {
      tagline: 'Modern dokunuşlar, 1.300 gr/m² hafif yapı ve kaymaz taban güvencesi',
      description:
        'Matrix koleksiyonu; %100 polyester ipliği, kaymaz tabanı ve 80×400 / 100×400 yolluk ile yuvarlak ölçü seçenekleriyle günlük kullanımda üstün pratiklik sağlar.',
      rooms: ['Oturma Odası', 'Koridor / Yolluk', 'Antre', 'Yemek Odası'],
      badges: ['Kaymaz Taban', '1.300 gr/m² Hafif', 'Yuvarlak Ebatlı'],
      specs: {
        yarn: '%100 Polyester',
        pileHeightMm: 5,
        density: '147.200 nokta / m²',
        weightGrM2: 1300,
        backing: 'Özel Kaymaz Taban',
        edge: 'Temiz Overlok',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: [
        '200x290',
        '160x230',
        '120x180',
        '100x400',
        '100x300',
        '100x200',
        '80x400',
        '80x300',
        '80x200',
        '80x150',
        '200x200y',
        '160x160y',
        '120x120y',
      ],
      careInstructions: CARE_FLAT,
    },
    [
      { img: 136, code: 'MX01', name: 'Matrix MX01', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true },
      { img: 139, code: 'MX02', name: 'Matrix MX02', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 140, code: 'MX03', name: 'Matrix MX03', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 143, code: 'MX05', name: 'Matrix MX05', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 141, code: 'MX06', name: 'Matrix MX06', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 144, code: 'MX07', name: 'Matrix MX07', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 148, code: 'MX09', name: 'Matrix MX09', colorFamily: 'Krem & Bej', colors: C_CREAM },
      { img: 138, code: 'MX10', name: 'Matrix MX10', colorFamily: 'Gri & Antrasit', colors: C_GREY },
      { img: 142, code: 'MX11', name: 'Matrix MX11', colorFamily: 'Krem & Bej', colors: C_CREAM },
    ]
  ),

  // 10. ANADOLU & ETNİK (Ahlat, Kütahya, Semerkand, Mervan) — 11 models
  ...buildSeries(
    'anadolu',
    'Anadolu & Etnik',
    {
      tagline: 'Ahlat — Geleneksel Anadolu motiflerinin 1.974.000 sıklıkla buluşması',
      description:
        'Ahlat serisi; 6 mm zarif hav yüksekliği, 1.974.000 dokuma sıklığı ve pamuk atkı yapısıyla Anadolu’nun güçlü kırmızı ve lacivert tonlarını evinize taşır.',
      rooms: ['Salon', 'Oturma Odası', 'Koridor / Yolluk'],
      badges: ['1.974.000 Sıklık', 'Pamuk Atkı', '6 mm Hav'],
      specs: {
        yarn: '%9 Pamuk, %91 Polyester (Pamuk Atkı)',
        pileHeightMm: 6,
        density: '1.974.000 nokta / m²',
        weightGrM2: 2200,
        backing: 'Pamuk Atkı Dokuma Taban',
        edge: 'Kısa Doğal Saçak',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['200x300', '160x230', '120x180', '100x300', '100x200', '80x300', '80x200', '80x150'],
      careInstructions: CARE_FLAT,
    },
    [
      { img: 145, code: 'HT02', name: 'Ahlat HT02', colorFamily: 'Bordo & Kırmızı', colors: C_RED, isFeatured: true },
      { img: 146, code: 'HT03', name: 'Ahlat HT03', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
      { img: 147, code: 'HT05', name: 'Ahlat HT05', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
    ]
  ),
  ...buildSeries(
    'anadolu',
    'Anadolu & Etnik',
    {
      tagline: 'Kütahya & Semerkand — Otantik pamuklu kilim dokuma',
      description:
        'Anadolu’nun köklü kilim geleneğinden ilham alan ince, hafif ve yüksek pamuk oranlı dokuma serileri; kolay serilir, taşınır ve günlük kullanımda konfor sunar.',
      rooms: ['Oturma Odası', 'Salon', 'Koridor / Yolluk', 'Antre'],
      badges: ['Yüksek Pamuk Oranı', 'Hafif Kilim Doku', 'Kolay Temizlenir'],
      specs: {
        yarn: '%47–63 Pamuk, %37–45 Polyester',
        pileHeightMm: 5,
        density: 'Otantik Kilim Dokuma',
        weightGrM2: 1700,
        backing: 'Doğal Pamuk Dokuma',
        edge: 'Otantik Saçak',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['200x300', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
      careInstructions: CARE_FLAT,
    },
    [
      { img: 149, code: 'KY02', name: 'Kütahya KY02', colorFamily: 'Krem & Bej', colors: C_CREAM, tagline: 'Kütahya — %63 Pamuk, 1.750 gr/m² otantik kilim' },
      { img: 152, code: 'SN01', name: 'Semerkand SN01', colorFamily: 'Bordo & Kırmızı', colors: C_RED, tagline: 'Semerkand — %47 Pamuk, 1.650 gr/m² tarihi dokuma' },
    ]
  ),
  ...buildSeries(
    'anadolu',
    'Anadolu & Etnik',
    {
      tagline: 'Mervan — Köklerinden ilham alan nostaljik sıcaklık ve 2.400 gr/m² kalite',
      description:
        'Mervan serisi; zengin renkleri, 2.400 gr/m² ağırlığı ve 6 mm zarif hav yüksekliğiyle klasik desen severler için 300×400 cm’ye kadar üretilmektedir.',
      rooms: ['Salon', 'Oturma Odası', 'Koridor / Yolluk'],
      badges: ['2.400 gr/m²', '300×400 Mevcut', '6 mm Hav'],
      specs: {
        yarn: '%100 Polyester',
        pileHeightMm: 6,
        density: '480.000 nokta / m²',
        weightGrM2: 2400,
        backing: 'Dokuma Taban',
        edge: 'Klasik Saçaklı',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['300x400', '240x340', '200x290', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
      careInstructions: CARE_FLAT,
    },
    [
      { img: 162, code: 'MV01', name: 'Mervan MV01', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
      { img: 158, code: 'MV02', name: 'Mervan MV02', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
      { img: 160, code: 'MV03', name: 'Mervan MV03', colorFamily: 'Mavi & Lacivert', colors: C_BLUE },
      { img: 168, code: 'MV04', name: 'Mervan MV04', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
      { img: 164, code: 'MV05', name: 'Mervan MV05', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
      { img: 159, code: 'MV06', name: 'Mervan MV06', colorFamily: 'Bordo & Kırmızı', colors: C_RED },
    ]
  ),

  // 11. ÖZEL KESİM TASARIM & YOLLUK (Showroom Seçkisi) — 26 models
  ...buildSeries(
    'ozel-kesim',
    'Özel Kesim Tasarım & Yolluk',
    {
      tagline: 'Showroom özel koleksiyonu — Figürlü oval, dilimli, deri post ve özel yolluklar',
      description:
        'Standart dikdörtgen formların ötesine geçen özel kesim tasarım halılar; salon, koridor ve mutfaklarda iddialı, modern ve dekoratif bir odak noktası yaratır. İstediğiniz ölçüde hazırlanabilir.',
      rooms: ['Salon', 'Koridor / Yolluk', 'Antre', 'Oturma Odası'],
      badges: ['Özel Kesim Tasarım', 'Showroom Seçkisi', 'Özel Ölçü'],
      specs: {
        yarn: 'Özel Lazer Kesim / Kadife & Deri Efektli Dokuma',
        pileHeightMm: 8,
        density: 'Özel Tasarım Üretim',
        weightGrM2: 2100,
        backing: 'Kaymaz / Özel Kesim Taban',
        edge: 'Lazer & Figürlü Özel Bitim',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: true,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['200x290', '160x230', '120x180', '100x300', '80x300', '80x150'],
      careInstructions: CARE_FLAT,
    },
    [
      { img: 18, code: 'OZ-01', name: 'Gold Halka Dilimli Oval', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, isFeatured: true, rooms: ['Salon', 'Oturma Odası'] },
      { img: 19, code: 'OZ-02', name: 'Gold Halka Koridor Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 47, code: 'OZ-03', name: 'Siyah Gold Madalyon Oval', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, isFeatured: true, rooms: ['Salon', 'Oturma Odası'] },
      { img: 46, code: 'OZ-04', name: 'Siyah Gold Mutfak & Hol Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 45, code: 'OZ-05', name: 'Lazer Kesim Deri Post Halı', colorFamily: 'Krem & Bej', colors: [{ name: 'Taba Deri', hex: '#A46A3E' }, { name: 'Koyu Kahve', hex: '#2B2018' }], isFeatured: true, rooms: ['Salon', 'Oturma Odası'] },
      { img: 24, code: 'OZ-06', name: 'Kafes Desen Siyah Gold Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 25, code: 'OZ-07', name: 'Beyaz Gold Geometrik Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 17, code: 'OZ-08', name: 'Antrasit Gold Çizgi Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 42, code: 'OZ-09', name: 'Krem Gold Modern Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 20, code: 'OZ-10', name: 'Siyah Mermer Gold Yolluk', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 22, code: 'OZ-11', name: 'Vizon Dilimli Oval Yolluk', colorFamily: 'Krem & Bej', colors: C_CREAM, rooms: ['Koridor / Yolluk', 'Antre'] },
      { img: 23, code: 'OZ-12', name: 'Vizon Dilimli Oval Salon', colorFamily: 'Krem & Bej', colors: C_CREAM, rooms: ['Salon', 'Oturma Odası'] },
      { img: 27, code: 'OZ-13', name: 'Küre Desen Siyah Gold Oval', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Salon', 'Oturma Odası'] },
      { img: 30, code: 'OZ-14', name: 'Krem Gold Küre Oval Salon', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Salon', 'Oturma Odası'] },
      { img: 28, code: 'OZ-15', name: 'Çerçeveli Krem Siyah Salon', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Salon', 'Yemek Odası'] },
      { img: 32, code: 'OZ-16', name: 'Zümrüt & Gold Dilimli Özel Halı', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Zümrüt Yeşil', hex: '#237A57' }, { name: 'Altın', hex: '#CFA95B' }, { name: 'Antrasit', hex: '#2D2E2E' }], rooms: ['Salon', 'Oturma Odası'] },
      { img: 21, code: 'OZ-17', name: 'Sonsuzluk Zümrüt & Krem Özel', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Zümrüt', hex: '#1F5C4E' }, { name: 'Bordo', hex: '#A04A44' }, { name: 'Krem', hex: '#EDE8E0' }], rooms: ['Oturma Odası', 'Antre'] },
      { img: 26, code: 'OZ-18', name: 'Altın Taş Üçlü Oval Salon', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Salon'] },
      { img: 29, code: 'OZ-19', name: 'Mermer & Bordo Modern Form', colorFamily: 'Çok Renkli & Özel', colors: C_RED, rooms: ['Salon', 'Oturma Odası'] },
      { img: 31, code: 'OZ-20', name: 'Geometrik Daireler Mavi & Kahve', colorFamily: 'Çok Renkli & Özel', colors: C_BLUE, rooms: ['Oturma Odası', 'Antre'] },
      { img: 34, code: 'OZ-21', name: 'Amber & Siyah Halka Özel Kesim', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Oturma Odası', 'Antre'] },
      { img: 35, code: 'OZ-22', name: 'Antrasit Bordürlü Modern Salon', colorFamily: 'Gri & Antrasit', colors: C_GREY, rooms: ['Salon', 'Oturma Odası'] },
      { img: 36, code: 'OZ-23', name: 'Zeytin Yeşili Modern Desen', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Zeytin Yeşili', hex: '#7A8B56' }, { name: 'Siyah', hex: '#222220' }], rooms: ['Oturma Odası', 'Salon'] },
      { img: 37, code: 'OZ-24', name: 'Siyah Taş Mozaik Dilimli Salon', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Salon'] },
      { img: 39, code: 'OZ-25', name: 'Klasik Siyah Gold Dilimli Oval', colorFamily: 'Siyah & Gold', colors: C_BLACK_GOLD, rooms: ['Salon'] },
      { img: 41, code: 'OZ-26', name: 'Antrasit Çerçeveli Modern Salon', colorFamily: 'Gri & Antrasit', colors: C_GREY, rooms: ['Salon', 'Oturma Odası'] },
      { img: 44, code: 'OZ-27', name: 'Yarış Arabaları Çocuk Odası Halısı', colorFamily: 'Çok Renkli & Özel', colors: C_RED, rooms: ['Çocuk Odası'], tagline: 'Çocuk odaları için eğlenceli yol ve yarış arabası desenli halı' },
    ]
  ),

  // 12. TAVŞAN POSTU & PELUŞ SERİLERİ — 12 models
  ...buildSeries(
    'pelus-post',
    'Tavşan Postu & Peluş',
    {
      tagline: '160’lık ve 200’lük rulo — Post, bulut, kare, oval ve yuvarlak özel kesim',
      description:
        'Ultra yumuşak tavşan tüyü, kabartmalı Bubble ve Zümrüt peluş serileri; yatak odası, genç odası ve modern salonlarda istenilen renk ve özel formda (post, bulut, oval, yuvarlak) kesilerek hazırlanır.',
      rooms: ['Yatak Odası', 'Oturma Odası', 'Çocuk Odası', 'Salon'],
      badges: ['Özel Form Kesim', '160 / 200 Rulo', 'Ultra Yumuşak'],
      specs: {
        yarn: 'Ultra Yumuşak Tavşan Tüyü / Bubble Peluş',
        pileHeightMm: 18,
        density: 'Yoğun Peluş Dokuma',
        weightGrM2: 2200,
        backing: 'Yumuşak Süet / Kaymaz Taban',
        edge: 'Özel Form Kesim & Temiz Bitim',
        underfloorHeating: true,
        dustFree: true,
        robotVacuum: false,
        easyClean: true,
        customRunner: true,
      },
      availableSizeIds: ['200x290', '160x230', '120x180', '80x150', '160x160y', '200x200y'],
      careInstructions: CARE_PLUSH,
    },
    [
      { img: 156, code: 'PL-BB01', name: 'Bubble Peluş Serisi (7 Renk)', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true, isNew: true, tagline: 'Krem, Pembe, Taş, Antrasit, Beyaz, Gri ve Siyah Bubble serisi' },
      { img: 161, code: 'PL-BB02', name: 'Bubble Renkli Seri (4 Ton)', colorFamily: 'Gri & Antrasit', colors: C_GREY, tagline: 'Antrasit, Pudra, Gri ve Taş kırçıllı renkli Bubble serisi' },
      { img: 157, code: 'PL-CL01', name: 'Tavşan Tüyü Class Serisi (6 Renk)', colorFamily: 'Krem & Bej', colors: C_CREAM, isFeatured: true, tagline: 'Vizon, Antrasit, Pudra, Taş, Gri ve Krem Class tavşan tüyü' },
      { img: 155, code: 'PL-ZM01', name: 'Zümrüt Peluş Serisi (6 Renk)', colorFamily: 'Krem & Bej', colors: C_CREAM, tagline: 'Antrasit, Taş, Vizon, Pudra, Gri ve Krem Zümrüt serisi' },
      { img: 12, code: 'PL-TP00', name: 'Tavşan Postu Tüm Renk Kartelası', colorFamily: 'Çok Renkli & Özel', colors: C_RED, tagline: '160’lık & 200’lük rulo — post, bulut, kare, oval ve yuvarlak özel kesim' },
      { img: 10, code: 'PL-TP01', name: 'Tavşan Postu — Beyaz', colorFamily: 'Krem & Bej', colors: [{ name: 'Beyaz', hex: '#F6F5F2' }] },
      { img: 11, code: 'PL-TP02', name: 'Tavşan Postu — Tütün', colorFamily: 'Krem & Bej', colors: [{ name: 'Tütün Kahve', hex: '#6F3A1E' }] },
      { img: 13, code: 'PL-TP03', name: 'Tavşan Postu — Şeker Pembe', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Şeker Pembe', hex: '#F6A49B' }] },
      { img: 16, code: 'PL-TP04', name: 'Tavşan Postu — Lila', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Lila', hex: '#C6979E' }] },
      { img: 15, code: 'PL-TP05', name: 'Tavşan Postu — Hardal', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Hardal', hex: '#B48312' }] },
      { img: 14, code: 'PL-TP06', name: 'Tavşan Postu — Turuncu', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Turuncu', hex: '#E06E12' }] },
      { img: 9, code: 'PL-TP07', name: 'Tavşan Postu — Sarı', colorFamily: 'Çok Renkli & Özel', colors: [{ name: 'Sarı', hex: '#E89B0C' }] },
    ]
  ),
];

export function formatM2(m2: number): string {
  return m2.toFixed(2).replace('.', ',') + ' m²';
}

export function getSizesForProduct(product: RugProduct): RugSize[] {
  return product.availableSizeIds
    .map((id) => STANDARD_SIZES.find((s) => s.id === id))
    .filter((s): s is RugSize => Boolean(s));
}
