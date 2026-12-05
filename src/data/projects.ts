export type ProjectCategory =
  | 'Merdiven Halı Kaplama'
  | 'Duvardan Duvara & Ofis'
  | 'Çim Halı & Dış Mekân';

export interface InstallationProject {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  description: string;
  image: string;
}

export const PROJECTS: InstallationProject[] = [
  // Merdiven Halı Kaplama
  {
    id: 'proj-214',
    title: 'Doğal Sisal Bukle Döner Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Villa Uygulaması',
    description: 'Kavisli döner ahşap merdivenlerde milimetrik kesim doğal sisal bukle halı kaplama.',
    image: './images/projects/proj_214.jpg',
  },
  {
    id: 'proj-219',
    title: 'Kavisli Basamak Sisal Kaplama',
    category: 'Merdiven Halı Kaplama',
    location: 'Villa Girişi',
    description: 'Yuvarlak rıht ve kavisli ilk basamaklarda dikişsiz, pürüzsüz uygulama işçiliği.',
    image: './images/projects/proj_219.jpg',
  },
  {
    id: 'proj-185',
    title: 'Kadife Gri Döner Villa Merdiveni',
    category: 'Merdiven Halı Kaplama',
    location: 'Dubleks Konut',
    description: 'Yumuşak kadife dokulu gri halı ile ses yalıtımlı ve kaymaz tam basamak kaplama.',
    image: './images/projects/proj_185.jpg',
  },
  {
    id: 'proj-188',
    title: 'Antrasit Parlak Dokulu Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Modern Villa',
    description: 'Modern antrasit tonlarda, yoğun trafiğe dayanıklı lüks merdiven halı kaplama.',
    image: './images/projects/proj_188.jpg',
  },
  {
    id: 'proj-202',
    title: 'Pirinç Çubuklu Klasik Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Özel Konut',
    description: 'Vizon kadife merdiven halısı ve dekoratif pirinç sabitleme çubukları ile tamamlanan proje.',
    image: './images/projects/proj_202.jpg',
  },
  {
    id: 'proj-201',
    title: 'Krom Çubuklu Kırmızı Kadife Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Protokol & Villa',
    description: 'Özel kavisli basamaklarda krom çubuk detaylı kırmızı protokol kadife halı uygulaması.',
    image: './images/projects/proj_201.jpg',
  },
  {
    id: 'proj-194',
    title: 'Ahşap Kenarlı Bordürlü Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Villa Uygulaması',
    description: 'Basamak kenarlarında ahşap detayı açıkta bırakan şık orta yol bordürlü uygulama.',
    image: './images/projects/proj_194.jpg',
  },
  {
    id: 'proj-197',
    title: 'Döner Merdiven Vizon Orta Yol',
    category: 'Merdiven Halı Kaplama',
    location: 'Konut Projesi',
    description: 'Döner merdiven açısına göre her basamağa özel kesilen estetik vizon orta yol halı.',
    image: './images/projects/proj_197.jpg',
  },
  {
    id: 'proj-204',
    title: 'Dış Mekân Kırmızı Protokol Merdiveni',
    category: 'Merdiven Halı Kaplama',
    location: 'Yalı / Köşk Girişi',
    description: 'Dış hava koşullarına dayanıklı kırmızı halı ile bahçe ve köşk giriş merdiveni kaplaması.',
    image: './images/projects/proj_204.jpg',
  },
  {
    id: 'proj-210',
    title: 'Ferforje Giriş Kırmızı Halı Uygulaması',
    category: 'Merdiven Halı Kaplama',
    location: 'Tarihi Konak',
    description: 'Geniş mermer giriş merdivenlerinde gergin ve kusursuz hizalı kırmızı halı döşeme.',
    image: './images/projects/proj_210.jpg',
  },
  {
    id: 'proj-223',
    title: 'Füme Peluş Kavisli Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Dubleks Konut',
    description: 'Yüksek konforlu füme tonlu halıfleks ile sessiz ve sıcak basamak deneyimi.',
    image: './images/projects/proj_223.jpg',
  },
  {
    id: 'proj-226',
    title: 'Koyu Antrasit Döner Basamak',
    category: 'Merdiven Halı Kaplama',
    location: 'Modern Konut',
    description: 'Üçgen dönüş basamaklarında sıfır boşluklu hassas merdiven halı işçiliği.',
    image: './images/projects/proj_226.jpg',
  },
  {
    id: 'proj-190',
    title: 'Koyu Kahve Bukle Merdiven Kaplama',
    category: 'Merdiven Halı Kaplama',
    location: 'Konut Uygulaması',
    description: 'Leke tutmayan bukle dokulu koyu kahve merdiven kaplama.',
    image: './images/projects/proj_190.jpg',
  },
  {
    id: 'proj-008',
    title: 'Geometrik Desenli Döner Merdiven',
    category: 'Merdiven Halı Kaplama',
    location: 'Darıca / Kocaeli',
    description: 'Modern geometrik desenli halı ile karakterli ve kaymaz merdiven yenilemesi.',
    image: './images/projects/proj_008.jpg',
  },
  {
    id: 'proj-001',
    title: 'Antrasit Apartman / İş Yeri Merdiveni',
    category: 'Merdiven Halı Kaplama',
    location: 'Darıca / Kocaeli',
    description: 'Yoğun kullanıma dayanıklı ticari sınıf antrasit merdiven halı döşemesi.',
    image: './images/projects/proj_001.jpg',
  },
  {
    id: 'proj-165',
    title: 'Bordo Klasik Merdiven Uygulaması',
    category: 'Merdiven Halı Kaplama',
    location: 'Konut & Mescid',
    description: 'Klasik bordo tonlarında tam kaplama merdiven halı uygulaması.',
    image: './images/projects/proj_165.jpg',
  },

  // Duvardan Duvara & Ofis
  {
    id: 'proj-195',
    title: 'Antrasit Kadife Koridor & Hol Kaplama',
    category: 'Duvardan Duvara & Ofis',
    location: 'Konut Projesi',
    description: 'Merdiven sahanlığı ve koridorlarda bütüncül duvardan duvara kadife halı döşeme.',
    image: './images/projects/proj_195.jpg',
  },
  {
    id: 'proj-203',
    title: 'Vizon Duvardan Duvara Hol Uygulaması',
    category: 'Duvardan Duvara & Ofis',
    location: 'Konut Projesi',
    description: 'Süpürgelik kenarlarına tam oturan pürüzsüz duvardan duvara halıfleks kaplama.',
    image: './images/projects/proj_203.jpg',
  },
  {
    id: 'proj-002',
    title: 'Ofis & Ticari Alan Halıfleks Döşeme',
    category: 'Duvardan Duvara & Ofis',
    location: 'Darıca / Kocaeli',
    description: 'Akustik konfor ve profesyonel görünüm sunan ticari tip antrasit halıfleks uygulaması.',
    image: './images/projects/proj_002.jpg',
  },
  {
    id: 'proj-005',
    title: 'Etkinlik & Oyun Alanı Zemin Kaplama',
    category: 'Duvardan Duvara & Ofis',
    location: 'Eğitim / Etkinlik Alanı',
    description: 'Çocukların güvenle vakit geçirebileceği yumuşak ve hijyenik duvardan duvara kaplama.',
    image: './images/projects/proj_005.jpg',
  },
  {
    id: 'proj-006',
    title: 'Cami & Mescid Giriş-Merdiven Kaplama',
    category: 'Duvardan Duvara & Ofis',
    location: 'Darıca / Kocaeli',
    description: 'Mescid ve ibadethane merdiven ile ayakkabılık holü tam halı kaplama projesi.',
    image: './images/projects/proj_006.jpg',
  },
  {
    id: 'proj-003',
    title: 'Yerinde Profesyonel Kesim & Montaj',
    category: 'Duvardan Duvara & Ofis',
    location: 'Uygulama Ekibimiz',
    description: 'Kendi uzman ekibimizle yerinde ücretsiz keşif, ölçü alımı ve anahtar teslim montaj.',
    image: './images/projects/proj_003.jpg',
  },

  // Çim Halı & Dış Mekân
  {
    id: 'proj-175',
    title: 'Kafe & Mağaza Önü Çim Halı Kaplama',
    category: 'Çim Halı & Dış Mekân',
    location: 'Ticari İşletme',
    description: 'Sarıyer Börekçisi giriş ve dış mekân alanında dört mevsim dayanıklı çim halı uygulaması.',
    image: './images/projects/proj_175.jpg',
  },
  {
    id: 'proj-176',
    title: 'Teras & Giriş Basamağı Çim Halı',
    category: 'Çim Halı & Dış Mekân',
    location: 'Kafe / Teras',
    description: 'Su tahliyeli, UV korumalı yoğun dokulu çim halı ile teras ve basamak kaplama.',
    image: './images/projects/proj_176.jpg',
  },
  {
    id: 'proj-173',
    title: 'Dekoratif Duvar Paneli Çim Halı',
    category: 'Çim Halı & Dış Mekân',
    location: 'İç Mekân Tasarım',
    description: 'Dikey mimari duvar panellerinde modern peyzaj etkisi yaratan dekoratif çim halı.',
    image: './images/projects/proj_173.jpg',
  },
  {
    id: 'proj-181',
    title: 'Çelik Merdiven Basamağı Çim Halı',
    category: 'Çim Halı & Dış Mekân',
    location: 'Teras / Bahçe',
    description: 'Kaymayı önleyen, açık havaya dayanıklı özel kesim çim halı basamak kaplama.',
    image: './images/projects/proj_181.jpg',
  },
];

