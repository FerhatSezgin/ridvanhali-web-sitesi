export interface RugSize {
  id: string;
  widthCm: number;
  lengthCm: number;
  label: string; // e.g. "200 × 290 cm"
  areaM2: number; // e.g. 5.8
  commonName: string; // e.g. "6 m² Salon Halısı"
  sizeClass: '8m2' | '6m2' | '4m2' | '2-3m2' | 'yolluk';
  roomFit: string;
}

export interface RugCollection {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  coverImage: string;
  pileLabel: string;
  yarnShort: string;
  highlight: string;
}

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
  colorFamily: 'Krem & Bej' | 'Toprak & Terracotta' | 'Antrasit & Siyah' | 'Gül & İnci';
  colors: { name: string; hex: string }[];
  rooms: ('Salon' | 'Oturma Odası' | 'Yatak Odası' | 'Yemek Odası' | 'Koridor / Yolluk' | 'Antre')[];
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
    id: '240x340',
    widthCm: 240,
    lengthCm: 340,
    label: '240 × 340 cm',
    areaM2: 8.16,
    commonName: '8 m² Büyük Salon',
    sizeClass: '8m2',
    roomFit: 'Geniş salonlar, büyük L koltuklar ve 8–10 kişilik yemek masaları için ideal.',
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
    commonName: '2 m² Küçük Oda / Çalışma',
    sizeClass: '2-3m2',
    roomFit: 'Çalışma odaları, genç odaları, giyinme alanları ve geniş antreler için uygun.',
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
    id: '80x300',
    widthCm: 80,
    lengthCm: 300,
    label: '80 × 300 cm',
    areaM2: 2.4,
    commonName: 'Standart Uzun Yolluk',
    sizeClass: 'yolluk',
    roomFit: 'Standart apartman koridorları ve uzun mutfak tezgah önleri için en popüler yolluk ölçüsü.',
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
];

export const COLLECTIONS: RugCollection[] = [
  {
    id: 'lumina',
    name: 'Lumina',
    subtitle: 'Rölyef & İpeksi Minimalizm',
    description:
      'Yüksek ve alçak hav geçişleriyle oluşturulan heykelsi rölyef yüzeyler, doğal ışıkla birlikte mekânda sakin bir derinlik kurar.',
    coverImage: './images/lumina-ivory.jpg',
    pileLabel: '11 mm Rölyef Hav',
    yarnShort: 'Akrilik & Viskon',
    highlight: '2026 İmza Koleksiyon',
  },
  {
    id: 'anatolia',
    name: 'Anatolia Modern',
    subtitle: 'Mimari Geometri & Doğal Yün Dokusu',
    description:
      'Anadolu’nun zamansız geometrik dilini çağdaş mimari çizgiler ve sıcak toprak tonlarıyla yeniden yorumlayan yoğun dokuma serisi.',
    coverImage: './images/anatolia-terracotta.jpg',
    pileLabel: '10 mm Yoğun Dokuma',
    yarnShort: 'Yün Tuşeli Akrilik',
    highlight: 'Yüksek Sıklık',
  },
  {
    id: 'vela',
    name: 'Vela Bukle',
    subtitle: 'Doğal Keten Hissi & Organik Doku',
    description:
      'İskandinav sadeliğini bukle dokumanın yumuşak ritmiyle buluşturan, tozumaz ve robot süpürge dostu yalın seri.',
    coverImage: './images/vela-oatmeal.jpg',
    pileLabel: '9 mm Bukle Doku',
    yarnShort: 'Özel Bukle & Pamuk',
    highlight: 'Tozumaz & Robot Uyumlu',
  },
  {
    id: 'siena',
    name: 'Siena Vintage',
    subtitle: 'Eskitme Zarafet & İnce İpek Parıltısı',
    description:
      'Klasik madalyon ve bordür mirasını modern yumuşak geçişlerle harmanlayan, zarif parlaklığa sahip çağdaş vintage koleksiyon.',
    coverImage: './images/siena-rose.jpg',
    pileLabel: '8 mm İnce İpeksi Hav',
    yarnShort: 'Viskon & Triko Akrilik',
    highlight: 'Özel Kesme Yolluklu',
  },
];

export const PRODUCTS: RugProduct[] = [
  {
    id: 'lumina-fildisi-dalga',
    code: 'RH-LM-101',
    name: 'Lumina Fildişi Dalga',
    collectionId: 'lumina',
    collectionName: 'Lumina',
    tagline: 'Heykelsi rölyef konturlarla dingin salon atmosferi',
    description:
      'Fildişi, kaymak taşı ve şampanya beji tonlarında üç boyutlu oyma rölyef yapısıyla dokunan Lumina 101; geniş salonlarda ferah, mimari ve zamansız bir zemin kurgusu sunar. %100 doğal pamuk tabanı sayesinde yerden ısıtmalı zeminlere tam uyum sağlar.',
    image: './images/lumina-ivory.jpg',
    detailImage: './images/craft-macro.jpg',
    colorFamily: 'Krem & Bej',
    colors: [
      { name: 'Fildişi', hex: '#F2ECE1' },
      { name: 'Şampanya Beji', hex: '#D8CBB8' },
      { name: 'Sıcak Taş', hex: '#B9AA95' },
    ],
    rooms: ['Salon', 'Oturma Odası', 'Yatak Odası'],
    badges: ['2026 Yeni Seri', 'Tozumaz', 'Rölyef Doku'],
    isNew: true,
    isFeatured: true,
    specs: {
      yarn: '%70 Yüksek Kalite Triko Akrilik, %30 İpeksi Viskon',
      pileHeightMm: 11,
      density: '1.000.000 nokta / m²',
      weightGrM2: 2750,
      backing: '%100 Doğal Pamuk Taban',
      edge: 'Kendinden İnce Pamuk Saçaklı',
      underfloorHeating: true,
      dustFree: true,
      robotVacuum: true,
      easyClean: true,
      customRunner: true,
    },
    availableSizeIds: ['240x340', '200x290', '160x230', '120x180', '100x300', '80x300', '80x150'],
    careInstructions: [
      'Elektrik süpürgesinin fırçasız ucu ile düzenli olarak hav yönünde süpürünüz.',
      'Leke oluştuğunda bastırarak tampon yapınız, sürtmeden doğal halı şampuanı ile siliniz.',
      'Doğal pamuk tabanlı halılarda yıkama sonrası en veya boy yönünde %2–3 oranında doğal çekme görülebilir.',
    ],
  },
  {
    id: 'lumina-kum-kemer',
    code: 'RH-LM-104',
    name: 'Lumina Kum Kemer',
    collectionId: 'lumina',
    collectionName: 'Lumina',
    tagline: 'Organik kemer formları ve fırçalanmış bronz yansımalar',
    description:
      'Sıcak kum ve bisküvi beji zemin üzerine modern mimari kemer dokunuşları ve zarif bronz-altın geçişleriyle tasarlandı. Işığın açısına göre ton değiştiren mat-kadife yüzeyiyle oturma ve yemek odalarına seçkin bir sıcaklık katar.',
    image: './images/lumina-sand.jpg',
    detailImage: './images/craft-macro.jpg',
    colorFamily: 'Krem & Bej',
    colors: [
      { name: 'Sıcak Kum', hex: '#DDD0BC' },
      { name: 'Bisküvi Bej', hex: '#C6B196' },
      { name: 'Fırçalı Bronz', hex: '#9E7852' },
    ],
    rooms: ['Salon', 'Yemek Odası', 'Oturma Odası'],
    badges: ['Özel Seri', 'Özel Kesme Yolluk'],
    isNew: true,
    isFeatured: true,
    specs: {
      yarn: '%75 Yumuşak Tuşeli Akrilik, %25 Doğal Viskon',
      pileHeightMm: 11,
      density: '1.000.000 nokta / m²',
      weightGrM2: 2680,
      backing: '%100 Doğal Pamuk Taban',
      edge: 'Gizli Overlok & Düz Bitim',
      underfloorHeating: true,
      dustFree: true,
      robotVacuum: true,
      easyClean: true,
      customRunner: true,
    },
    availableSizeIds: ['240x340', '200x290', '160x230', '120x180', '100x300', '100x200', '80x300'],
    careInstructions: [
      'Ağartıcı ve yoğun kimyasal içeren temizleyicilerden kaçınınız.',
      'Halının yüzeyini korumak için güneş ışığına doğrudan maruz kalan alanlarda 6 ayda bir yön değiştiriniz.',
      'Profesyonel halı yıkama hizmeti tercih edilmesi önerilir.',
    ],
  },
  {
    id: 'anatolia-terrakota-geometri',
    code: 'RH-AN-202',
    name: 'Anatolia Terrakota',
    collectionId: 'anatolia',
    collectionName: 'Anatolia Modern',
    tagline: 'Sıcak toprak tonlarında çağdaş Anadolu geometrisi',
    description:
      'Pişmiş toprak, yanık sienna, traverten kumu ve antrasit kontrastıyla güçlü bir karakter taşıyan Anatolia 202; doğal ahşap parke ve minimal mobilyalarla kusursuz bir görsel denge oluşturur. Yüksek yoğunluklu dokusuyla yoğun ayak trafiğine karşı üstün dayanıklılık sağlar.',
    image: './images/anatolia-terracotta.jpg',
    detailImage: './images/craft-macro.jpg',
    colorFamily: 'Toprak & Terracotta',
    colors: [
      { name: 'Terrakota', hex: '#B46444' },
      { name: 'Traverten Kumu', hex: '#D9CBB9' },
      { name: 'Espresso Kömür', hex: '#2D2824' },
    ],
    rooms: ['Salon', 'Oturma Odası', 'Antre'],
    badges: ['Yüksek Sıklık', 'Leke Dirençli'],
    isFeatured: true,
    specs: {
      yarn: '%100 Yün Tuşeli Premium Akrilik',
      pileHeightMm: 10,
      density: '1.200.000 nokta / m²',
      weightGrM2: 2950,
      backing: '%100 Doğal Pamuk Taban',
      edge: 'Kısa Doğal Saçak',
      underfloorHeating: true,
      dustFree: true,
      robotVacuum: true,
      easyClean: true,
      customRunner: false,
    },
    availableSizeIds: ['240x340', '200x290', '160x230', '120x180'],
    careInstructions: [
      'Yoğun dokuma yapısı sayesinde toz ve kiri yüzeye hapseder; haftada 2 kez süpürmeniz yeterlidir.',
      'Sıvı dökülmelerinde emici bir bezle hızlıca tampon yapınız.',
      'Silkeleme veya çırpma işlemi yapmayınız.',
    ],
  },
  {
    id: 'anatolia-mimari-kafes',
    code: 'RH-AN-209',
    name: 'Anatolia Mimari Çizgi',
    collectionId: 'anatolia',
    collectionName: 'Anatolia Modern',
    tagline: 'Fildişi ve espresso siyahının zamansız grafik dengesi',
    description:
      'Modern mimarinin ızgara formundan ilham alan Anatolia 209, krem zemin üzerinde net espresso siyah çizgileriyle yemek odası ve modern salonlarda güçlü bir odak noktası yaratır. Kolay silinebilir yüzeyi sayesinde günlük kullanımda zahmetsizdir.',
    image: './images/anatolia-grid.jpg',
    detailImage: './images/craft-macro.jpg',
    colorFamily: 'Antrasit & Siyah',
    colors: [
      { name: 'Sıcak Krem', hex: '#EDE6DA' },
      { name: 'Espresso Siyah', hex: '#1E1C1A' },
      { name: 'Taş Grisi', hex: '#A9A196' },
    ],
    rooms: ['Yemek Odası', 'Salon', 'Oturma Odası'],
    badges: ['2026 Yeni Seri', 'Kolay Silinebilir'],
    isNew: true,
    isFeatured: true,
    specs: {
      yarn: '%85 Yün Efektli Akrilik, %15 Doğal Pamuk İplik',
      pileHeightMm: 10,
      density: '960.000 nokta / m²',
      weightGrM2: 2600,
      backing: '%100 Doğal Pamuk Taban',
      edge: 'Temiz Gizli Overlok',
      underfloorHeating: true,
      dustFree: true,
      robotVacuum: true,
      easyClean: true,
      customRunner: true,
    },
    availableSizeIds: ['240x340', '200x290', '160x230', '120x180', '100x300', '80x300'],
    careInstructions: [
      'Yemek masası altında kullanıma uygundur; sandalye ayak izi bırakmayan esnek iplik yapısındadır.',
      'Nemli beyaz mikrofiber bez ve ılık su ile kolayca temizlenebilir.',
      'Halı üzerine uzun süreli ağır mobilya konulduğunda konum değişimi önerilir.',
    ],
  },
  {
    id: 'vela-yulaf-bukle',
    code: 'RH-VL-305',
    name: 'Vela Yulaf Bukle',
    collectionId: 'vela',
    collectionName: 'Vela Bukle',
    tagline: 'Ham keten dokunuşlu, antialerjik ve tozumaz İskandinav serisi',
    description:
      'Doğal yulaf, krem ve ham keten tonlarının sakin bukle ilmeklerle buluştuğu Vela 305; özellikle yatak odaları, bebek/çocuk odaları ve koridorlar için sıfır hav çıkarma ve robot süpürge uyumuyla tasarlanmıştır. Örgü saçak detayı ile zanaatkar bir son dokunuş sunar.',
    image: './images/vela-oatmeal.jpg',
    detailImage: './images/craft-macro.jpg',
    colorFamily: 'Krem & Bej',
    colors: [
      { name: 'Yulaf Kremi', hex: '#E8E0D2' },
      { name: 'Ham Keten', hex: '#CFC4B2' },
      { name: 'Açık Vizon', hex: '#B4A795' },
    ],
    rooms: ['Yatak Odası', 'Koridor / Yolluk', 'Oturma Odası', 'Antre'],
    badges: ['Tozumaz & Antialerjik', 'Robot Süpürge', 'Özel Kesme Yolluk'],
    isFeatured: true,
    specs: {
      yarn: '%60 Özel Bukle Polipropilen-Akrilik, %40 Doğal Pamuk',
      pileHeightMm: 9,
      density: '720.000 nokta / m²',
      weightGrM2: 2350,
      backing: '%100 Doğal Pamuk Taban',
      edge: 'Özel Örgü Pamuk Saçak',
      underfloorHeating: true,
      dustFree: true,
      robotVacuum: true,
      easyClean: true,
      customRunner: true,
    },
    availableSizeIds: ['200x290', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
    careInstructions: [
      'Düşük ve sıkı bukle yapısı sayesinde robot süpürgeler takılmadan rahatça temizler.',
      'Toz ve tüy üretmeyen yapısı alerjik bünyeler için idealdir.',
      'Yolluk ölçülerinde istenilen boyda özel kesim ve saçak uygulaması yapılabilir.',
    ],
  },
  {
    id: 'siena-gul-inci-vintage',
    code: 'RH-SN-408',
    name: 'Siena Gül & İnci Vintage',
    collectionId: 'siena',
    collectionName: 'Siena Vintage',
    tagline: 'Yıkanmış klasik madalyon mirası ve ipeksi parlaklık',
    description:
      'Pudra terrakota, sıcak inci grisi ve antik fildişi renklerinin zarif eskitme efektiyle yorumlandığı Siena 408; ince 8 mm hav yüksekliği ve yüksek ilmek sıklığıyla el dokuması ipek halı hissini modern yaşam alanlarına taşır.',
    image: './images/siena-rose.jpg',
    detailImage: './images/craft-macro.jpg',
    colorFamily: 'Gül & İnci',
    colors: [
      { name: 'Pudra Terrakota', hex: '#C68B7A' },
      { name: 'İnci Grisi', hex: '#CFCBC4' },
      { name: 'Antik Fildişi', hex: '#ECE5D8' },
    ],
    rooms: ['Salon', 'Yatak Odası', 'Koridor / Yolluk', 'Antre'],
    badges: ['İpeksi Parlaklık', 'Özel Kesme Yolluk', 'İnce Doku'],
    isNew: true,
    isFeatured: true,
    specs: {
      yarn: '%65 İpeksi Viskon, %35 Triko Akrilik',
      pileHeightMm: 8,
      density: '1.400.000 nokta / m²',
      weightGrM2: 2450,
      backing: '%100 Doğal Pamuk Taban',
      edge: 'İnce Klasik Pamuk Saçak',
      underfloorHeating: true,
      dustFree: true,
      robotVacuum: true,
      easyClean: true,
      customRunner: true,
    },
    availableSizeIds: ['240x340', '200x290', '160x230', '120x180', '100x300', '100x200', '80x300', '80x150'],
    careInstructions: [
      'İnce ipeksi dokusunu korumak için düşük emiş gücünde ve fırçasız başlıkla süpürünüz.',
      'Viskon içerikli yüzeylerde aşırı sıcak su ve sert fırça kullanmayınız.',
      'Profesyonel kuru veya nazik yıkama önerilir.',
    ],
  },
];

export function formatM2(m2: number): string {
  return m2.toFixed(2).replace('.', ',') + ' m²';
}

export function getSizesForProduct(product: RugProduct): RugSize[] {
  return product.availableSizeIds
    .map((id) => STANDARD_SIZES.find((s) => s.id === id))
    .filter((s): s is RugSize => Boolean(s));
}

