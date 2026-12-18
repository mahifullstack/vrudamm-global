export type LanguageCode = 'en' | 'de' | 'es' | 'pt' | 'ru' | 'id' | 'vi' | 'ms';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  country: string;
  short: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', country: 'UK / Global', short: 'EN' },
  { code: 'de', name: 'Deutsch', country: 'Germany', short: 'DE' },
  { code: 'es', name: 'Español', country: 'Spain', short: 'ES' },
  { code: 'pt', name: 'Português', country: 'Brazil', short: 'PT' },
  { code: 'ru', name: 'Русский', country: 'Russia', short: 'RU' },
  { code: 'id', name: 'Bahasa Indonesia', country: 'Indonesia', short: 'ID' },
  { code: 'vi', name: 'Tiếng Việt', country: 'Vietnam', short: 'VI' },
  { code: 'ms', name: 'Bahasa Melayu', country: 'Malaysia', short: 'MS' },
];

export type TranslationKey =
  | 'nav.home'
  | 'nav.about'
  | 'nav.products'
  | 'nav.quality'
  | 'nav.process'
  | 'nav.global'
  | 'nav.insights'
  | 'nav.faq'
  | 'nav.contact'
  | 'nav.quote'
  | 'hero.eyebrow'
  | 'hero.heading'
  | 'hero.subheading'
  | 'hero.exploreProducts'
  | 'hero.requestQuote'
  | 'hero.stat1Title'
  | 'hero.stat1Sub'
  | 'hero.stat2Title'
  | 'hero.stat2Sub'
  | 'hero.stat3Title'
  | 'hero.stat3Sub'
  | 'footer.navigation'
  | 'footer.products'
  | 'footer.contact'
  | 'footer.rights';

export const TRANSLATIONS: Record<LanguageCode, Record<TranslationKey, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.products': 'Products',
    'nav.quality': 'Quality',
    'nav.process': 'Process',
    'nav.global': 'Global Presence',
    'nav.insights': 'Insights',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.quote': 'Request a Quote',
    'hero.eyebrow': 'Vrudamm Global · Dehydrated Food Exports',
    'hero.heading': 'Naturally Sourced. Carefully Dehydrated. Globally Delivered.',
    'hero.subheading':
      'Vrudamm Global is an international food export partner dedicated to supplying clean, consistent dehydrated onion and garlic ingredients to food manufacturers, seasoning blenders, and global importers.',
    'hero.exploreProducts': 'Explore Our Products',
    'hero.requestQuote': 'Request a Quote',
    'hero.stat1Title': '100% Pure Allium',
    'hero.stat1Sub': 'Zero Additives · Clean-Label',
    'hero.stat2Title': 'Lab & COA Verified',
    'hero.stat2Sub': 'Controlled Moisture & Microbial',
    'hero.stat3Title': 'Global B2B Freight',
    'hero.stat3Sub': '20ft / 40ft FCL · Export Packing',
    'footer.navigation': 'Navigation',
    'footer.products': 'Core Products',
    'footer.contact': 'Export Desk',
    'footer.rights': 'All rights reserved.',
  },
  de: {
    'nav.home': 'Startseite',
    'nav.about': 'Über uns',
    'nav.products': 'Produkte',
    'nav.quality': 'Qualität',
    'nav.process': 'Prozess',
    'nav.global': 'Globale Präsenz',
    'nav.insights': 'Einblicke',
    'nav.faq': 'FAQ',
    'nav.contact': 'Kontakt',
    'nav.quote': 'Angebot anfordern',
    'hero.eyebrow': 'Vrudamm Global · Export dehydrierter Lebensmittel',
    'hero.heading': 'Natürlich bezogen. Sorgfältig dehydriert. Weltweit geliefert.',
    'hero.subheading':
      'Vrudamm Global ist ein internationaler Exportpartner für reine, gleichbleibend hochwertige dehydrierte Zwiebel- und Knoblauchzutaten für Lebensmittelhersteller und Importeure.',
    'hero.exploreProducts': 'Produkte entdecken',
    'hero.requestQuote': 'Angebot anfordern',
    'hero.stat1Title': '100% Reines Allium',
    'hero.stat1Sub': 'Ohne Zusatzstoffe · Clean-Label',
    'hero.stat2Title': 'Labor & COA geprüft',
    'hero.stat2Sub': 'Kontrollierte Feuchtigkeit & Mikrobiologie',
    'hero.stat3Title': 'Globale B2B-Fracht',
    'hero.stat3Sub': '20ft / 40ft FCL · Exportverpackung',
    'footer.navigation': 'Navigation',
    'footer.products': 'Kernprodukte',
    'footer.contact': 'Exportabteilung',
    'footer.rights': 'Alle Rechte vorbehalten.',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.products': 'Productos',
    'nav.quality': 'Calidad',
    'nav.process': 'Proceso',
    'nav.global': 'Presencia Global',
    'nav.insights': 'Perspectivas',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contacto',
    'nav.quote': 'Solicitar Cotización',
    'hero.eyebrow': 'Vrudamm Global · Exportación de Alimentos Deshidratados',
    'hero.heading': 'Origen Natural. Deshidratado Cuidadoso. Entrega Global.',
    'hero.subheading':
      'Vrudamm Global es un socio internacional de exportación dedicado a suministrar ingredientes de cebolla y ajo deshidratados puros y consistentes para fabricantes e importadores globales.',
    'hero.exploreProducts': 'Explorar Productos',
    'hero.requestQuote': 'Solicitar Cotización',
    'hero.stat1Title': '100% Allium Puro',
    'hero.stat1Sub': 'Sin Aditivos · Etiqueta Limpia',
    'hero.stat2Title': 'Verificado por Laboratorio y COA',
    'hero.stat2Sub': 'Humedad y Microbiología Controladas',
    'hero.stat3Title': 'Carga B2B Global',
    'hero.stat3Sub': 'FCL 20ft / 40ft · Empaque de Exportación',
    'footer.navigation': 'Navegación',
    'footer.products': 'Productos Principales',
    'footer.contact': 'Mesa de Exportación',
    'footer.rights': 'Todos los derechos reservados.',
  },
  pt: {
    'nav.home': 'Início',
    'nav.about': 'Sobre Nós',
    'nav.products': 'Produtos',
    'nav.quality': 'Qualidade',
    'nav.process': 'Processo',
    'nav.global': 'Presença Global',
    'nav.insights': 'Insights',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contato',
    'nav.quote': 'Solicitar Orçamento',
    'hero.eyebrow': 'Vrudamm Global · Exportação de Alimentos Desidratados',
    'hero.heading': 'Origem Natural. Desidratação Cuidadosa. Entrega Global.',
    'hero.subheading':
      'A Vrudamm Global é uma parceira internacional de exportação dedicada ao fornecimento de ingredientes de cebola e alho desidratados puros e consistentes para indústrias e importadores.',
    'hero.exploreProducts': 'Explorar Produtos',
    'hero.requestQuote': 'Solicitar Orçamento',
    'hero.stat1Title': '100% Allium Puro',
    'hero.stat1Sub': 'Sem Aditivos · Clean-Label',
    'hero.stat2Title': 'Verificado em Laboratório e COA',
    'hero.stat2Sub': 'Umidade e Microbiologia Controladas',
    'hero.stat3Title': 'Frete B2B Global',
    'hero.stat3Sub': 'FCL 20ft / 40ft · Embalagem de Exportação',
    'footer.navigation': 'Navegação',
    'footer.products': 'Produtos Principais',
    'footer.contact': 'Mesa de Exportação',
    'footer.rights': 'Todos os direitos reservados.',
  },
  ru: {
    'nav.home': 'Главная',
    'nav.about': 'О нас',
    'nav.products': 'Продукция',
    'nav.quality': 'Качество',
    'nav.process': 'Процесс',
    'nav.global': 'География',
    'nav.insights': 'Статьи',
    'nav.faq': 'Вопросы',
    'nav.contact': 'Контакты',
    'nav.quote': 'Запросить цену',
    'hero.eyebrow': 'Vrudamm Global · Экспорт сушеных продуктов',
    'hero.heading': 'Натуральное сырье. Бережная сушка. Доставка по миру.',
    'hero.subheading':
      'Vrudamm Global — международный экспортный партнер, поставляющий чистый сушеный лук и чеснок стабильного качества для пищевых производств и импортеров по всему миру.',
    'hero.exploreProducts': 'Смотреть продукцию',
    'hero.requestQuote': 'Запросить цену',
    'hero.stat1Title': '100% чистый продукт',
    'hero.stat1Sub': 'Без добавок · Clean-Label',
    'hero.stat2Title': 'Лабораторный контроль и COA',
    'hero.stat2Sub': 'Контроль влажности и микробиологии',
    'hero.stat3Title': 'Глобальная B2B-логистика',
    'hero.stat3Sub': 'Контейнеры 20ft / 40ft FCL · Экспортная тара',
    'footer.navigation': 'Навигация',
    'footer.products': 'Основная продукция',
    'footer.contact': 'Экспортный отдел',
    'footer.rights': 'Все права защищены.',
  },
  id: {
    'nav.home': 'Beranda',
    'nav.about': 'Tentang Kami',
    'nav.products': 'Produk',
    'nav.quality': 'Kualitas',
    'nav.process': 'Proses',
    'nav.global': 'Jangkauan Global',
    'nav.insights': 'Wawasan',
    'nav.faq': 'FAQ',
    'nav.contact': 'Kontak',
    'nav.quote': 'Minta Penawaran',
    'hero.eyebrow': 'Vrudamm Global · Ekspor Pangan Kering',
    'hero.heading': 'Sumber Alami. Dikeringkan dengan Teliti. Dikirim ke Seluruh Dunia.',
    'hero.subheading':
      'Vrudamm Global adalah mitra ekspor pangan internasional yang memasok bahan bawang merah, bawang putih, dan bawang bombay kering berkualitas tinggi untuk produsen makanan global.',
    'hero.exploreProducts': 'Lihat Produk Kami',
    'hero.requestQuote': 'Minta Penawaran',
    'hero.stat1Title': '100% Allium Murni',
    'hero.stat1Sub': 'Tanpa Bahan Tambahan · Clean-Label',
    'hero.stat2Title': 'Teruji Lab & COA',
    'hero.stat2Sub': 'Kelembaban & Mikrobiologi Terkendali',
    'hero.stat3Title': 'Kargo B2B Global',
    'hero.stat3Sub': 'Kontainer 20ft / 40ft FCL · Kemasan Ekspor',
    'footer.navigation': 'Navigasi',
    'footer.products': 'Produk Utama',
    'footer.contact': 'Meja Ekspor',
    'footer.rights': 'Hak cipta dilindungi.',
  },
  vi: {
    'nav.home': 'Trang chủ',
    'nav.about': 'Về chúng tôi',
    'nav.products': 'Sản phẩm',
    'nav.quality': 'Chất lượng',
    'nav.process': 'Quy trình',
    'nav.global': 'Hiện diện toàn cầu',
    'nav.insights': 'Tin tức',
    'nav.faq': 'Hỏi đáp',
    'nav.contact': 'Liên hệ',
    'nav.quote': 'Yêu cầu báo giá',
    'hero.eyebrow': 'Vrudamm Global · Xuất khẩu thực phẩm sấy khô',
    'hero.heading': 'Nguồn gốc tự nhiên. Sấy khô chuẩn mực. Giao hàng toàn cầu.',
    'hero.subheading':
      'Vrudamm Global là đối tác xuất khẩu quốc tế chuyên cung cấp hành và tỏi sấy khô nguyên chất, đồng nhất cho các nhà sản xuất thực phẩm và nhà nhập khẩu toàn cầu.',
    'hero.exploreProducts': 'Khám phá sản phẩm',
    'hero.requestQuote': 'Yêu cầu báo giá',
    'hero.stat1Title': '100% Nguyên chất',
    'hero.stat1Sub': 'Không phụ gia · Clean-Label',
    'hero.stat2Title': 'Kiểm định Lab & COA',
    'hero.stat2Sub': 'Kiểm soát độ ẩm & vi sinh',
    'hero.stat3Title': 'Vận tải B2B toàn cầu',
    'hero.stat3Sub': 'Container 20ft / 40ft FCL · Đóng gói xuất khẩu',
    'footer.navigation': 'Điều hướng',
    'footer.products': 'Sản phẩm chủ lực',
    'footer.contact': 'Bộ phận xuất khẩu',
    'footer.rights': 'Bảo lưu mọi quyền.',
  },
  ms: {
    'nav.home': 'Utama',
    'nav.about': 'Tentang Kami',
    'nav.products': 'Produk',
    'nav.quality': 'Kualiti',
    'nav.process': 'Proses',
    'nav.global': 'Kehadiran Global',
    'nav.insights': 'Wawasan',
    'nav.faq': 'Soalan Lazim',
    'nav.contact': 'Hubungi',
    'nav.quote': 'Minta Sebut Harga',
    'hero.eyebrow': 'Vrudamm Global · Eksport Makanan Kering',
    'hero.heading': 'Sumber Semula Jadi. Dikeringkan Teliti. Dihantar ke Seluruh Dunia.',
    'hero.subheading':
      'Vrudamm Global ialah rakan eksport makanan antarabangsa yang membekalkan bahan bawang dan bawang putih kering yang bersih dan konsisten untuk pengilang makanan global.',
    'hero.exploreProducts': 'Terokai Produk Kami',
    'hero.requestQuote': 'Minta Sebut Harga',
    'hero.stat1Title': '100% Allium Tulen',
    'hero.stat1Sub': 'Tiada Bahan Tambahan · Clean-Label',
    'hero.stat2Title': 'Disahkan Makmal & COA',
    'hero.stat2Sub': 'Kelembapan & Mikrob Terkawal',
    'hero.stat3Title': 'Kargo B2B Global',
    'hero.stat3Sub': 'Kontena 20ft / 40ft FCL · Pembungkusan Eksport',
    'footer.navigation': 'Navigasi',
    'footer.products': 'Produk Teras',
    'footer.contact': 'Meja Eksport',
    'footer.rights': 'Hak cipta terpelihara.',
  },
};

