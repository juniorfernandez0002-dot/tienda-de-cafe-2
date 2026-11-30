export type CoffeeCategory =
  | 'microlotes'
  | 'especialidad'
  | 'organico'
  | 'espresso'
  | 'packs';

export type RoastLevel = 'Claro' | 'Medio' | 'Medio-Oscuro' | 'Oscuro';

export type ExportGrade =
  | 'Micro-lote Competencia (88+ SCA)'
  | 'Especialidad Exportación (85–87.5 SCA)'
  | 'Grado 1 Exportación Orgánico';

export type GrindOption =
  | 'Grano Entero'
  | 'Espresso'
  | 'Cafetera Italiana (Moka)'
  | 'V60 / Pour Over'
  | 'Prensa Francesa';

export type WeightOption = '250g' | '500g' | '1kg';

export interface CoffeeProduct {
  id: string;
  slug: string;
  name: string;
  shortSubtitle: string;
  category: CoffeeCategory;
  categoryLabel: string;
  variety: string;
  originRegion: string;
  farmName: string;
  altitude: string;
  process: 'Lavado' | 'Honey Dorado' | 'Natural' | 'Lavado Anaeróbico';
  roast: RoastLevel;
  roastIndex: 1 | 2 | 3 | 4; // 1=Claro, 2=Medio, 3=Medio-Oscuro, 4=Oscuro
  scaScore: number;
  exportGrade: ExportGrade;
  tastingNotes: string[];
  acidity: number; // 1-5
  body: number; // 1-5
  sweetness: number; // 1-5
  price250g: number;
  oldPrice250g?: number;
  isPromo?: boolean;
  promoLabel?: string;
  isBestSeller?: boolean;
  isOrganic?: boolean;
  stockCount: number;
  image: string;
  description: string;
  brewingRecommendation: string;
  isPack?: boolean;
  packContents?: string[];
}

export const GRIND_OPTIONS: GrindOption[] = [
  'Grano Entero',
  'Espresso',
  'Cafetera Italiana (Moka)',
  'V60 / Pour Over',
  'Prensa Francesa',
];

export const WEIGHT_MULTIPLIERS: Record<WeightOption, { factor: number; label: string; saveNote?: string }> = {
  '250g': { factor: 1, label: '250 g' },
  '500g': { factor: 1.85, label: '500 g', saveNote: 'Ahorras 8%' },
  '1kg': { factor: 3.45, label: '1 kg', saveNote: 'Ahorras 14%' },
};

export function getPriceForWeight(product: CoffeeProduct, weight: WeightOption): number {
  if (product.isPack) return product.price250g;
  return Math.round(product.price250g * WEIGHT_MULTIPLIERS[weight].factor);
}

export function getOldPriceForWeight(product: CoffeeProduct, weight: WeightOption): number | undefined {
  if (!product.oldPrice250g) return undefined;
  if (product.isPack) return product.oldPrice250g;
  return Math.round(product.oldPrice250g * WEIGHT_MULTIPLIERS[weight].factor);
}

export const STORE_INFO = {
  brandName: 'ORIGEN ALTO',
  legalName: 'Tostaduría y Exportadora Origen Alto S.A.C.',
  ruc: '20611482930',
  phone: '+51 984 512 390',
  email: 'pedidos@origenalto.pe',
  wholesaleEmail: 'mayoristas@origenalto.pe',
  freeShippingThreshold: 120,
  roasteryAddress: 'Calle Berlín 482, Miraflores · Lima, Perú',
  barrancoBarAddress: 'Av. Pedro de Osma 218, Barranco · Lima, Perú',
  hours: 'Lun – Sáb: 8:00 am – 8:00 pm | Dom: 9:00 am – 6:00 pm',
};

export const COFFEE_CATEGORIES: { id: CoffeeCategory | 'todos'; label: string; countNote: string }[] = [
  { id: 'todos', label: 'Todos los Cafés', countNote: 'Catálogo completo' },
  { id: 'microlotes', label: 'Micro-lotes Geisha & Bourbon', countNote: '88+ pts SCA' },
  { id: 'especialidad', label: 'Especialidad de Altura', countNote: '85–87.5 pts SCA' },
  { id: 'organico', label: 'Orgánico Exportación', countNote: 'Certificación USDA/UE' },
  { id: 'espresso', label: 'Espresso & Cafeteras', countNote: 'Crema y cuerpo' },
  { id: 'packs', label: 'Packs & Promos', countNote: 'Hasta -25% OFF' },
];

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: 'geisha-cajamarca-89',
    slug: 'geisha-cajamarca-89-sca',
    name: 'Geisha San Ignacio · Micro-lote 89.5 SCA',
    shortSubtitle: 'Finca El Mirador · Cajamarca · Tueste Claro-Medio',
    category: 'microlotes',
    categoryLabel: 'Micro-lote Competencia',
    variety: 'Geisha 100%',
    originRegion: 'San Ignacio, Cajamarca',
    farmName: 'Finca El Mirador (Fam. Guerrero)',
    altitude: '1,980 msnm',
    process: 'Lavado Anaeróbico',
    roast: 'Claro',
    roastIndex: 1,
    scaScore: 89.5,
    exportGrade: 'Micro-lote Competencia (88+ SCA)',
    tastingNotes: ['Flor de jazmín', 'Durazno blanco', 'Miel de azahar', 'Bergamota'],
    acidity: 5,
    body: 3,
    sweetness: 5,
    price250g: 68,
    oldPrice250g: 79,
    isPromo: true,
    promoLabel: 'COSECHA LIMITADA -14%',
    isBestSeller: true,
    isOrganic: true,
    stockCount: 18,
    image: '/images/coffee/prod-geisha.png',
    description:
      'Nuestro lote estrella de exportación hacia Tokio y Oslo. Cultivado a casi 2,000 metros en San Ignacio, fermentado durante 48 horas en tanques sellados para potenciar su perfil floral de jazmín y frutos de hueso con un postgusto sedoso y limpio.',
    brewingRecommendation:
      'Ideal para métodos de filtrado como V60, Chemex o Kalita Wave (proporción 1:16, agua a 92°C).',
  },
  {
    id: 'bourbon-rojo-villa-rica',
    slug: 'bourbon-rojo-villa-rica-honey',
    name: 'Bourbon Rojo · Villa Rica Honey Dorado',
    shortSubtitle: 'Finca Santa Rosa · Oxapampa · Dulzor Intenso',
    category: 'microlotes',
    categoryLabel: 'Micro-lote Competencia',
    variety: 'Bourbon Rojo',
    originRegion: 'Villa Rica, Pasco',
    farmName: 'Finca Santa Rosa',
    altitude: '1,720 msnm',
    process: 'Honey Dorado',
    roast: 'Medio',
    roastIndex: 2,
    scaScore: 88.2,
    exportGrade: 'Micro-lote Competencia (88+ SCA)',
    tastingNotes: ['Panela orgánica', 'Cereza madura', 'Cacao 70%', 'Avellana tostada'],
    acidity: 4,
    body: 4,
    sweetness: 5,
    price250g: 49,
    isBestSeller: true,
    isOrganic: false,
    stockCount: 42,
    image: '/images/coffee/prod-bourbon.png',
    description:
      'Secado lentamente en camas africanas conservando su mucílago natural (proceso Honey Dorado). Ofrece una taza vibrante, acaramelada y cremosa que equilibra perfectamente la acidez jugosa de cereza con notas profundas de panela y cacao.',
    brewingRecommendation:
      'Extraordinario en Prensa Francesa, AeroPress, V60 y espresso moderno de origen único.',
  },
  {
    id: 'caturra-organico-chanchamayo',
    slug: 'caturra-organico-chanchamayo',
    name: 'Caturra & Typica · Chanchamayo Orgánico',
    shortSubtitle: 'Certificado Orgánico de Exportación · Balance Diario',
    category: 'organico',
    categoryLabel: 'Orgánico Exportación',
    variety: 'Caturra & Typica',
    originRegion: 'Chanchamayo, Junín',
    farmName: 'Cooperativa Alto Perené',
    altitude: '1,650 msnm',
    process: 'Lavado',
    roast: 'Medio',
    roastIndex: 2,
    scaScore: 86.0,
    exportGrade: 'Grado 1 Exportación Orgánico',
    tastingNotes: ['Chocolate con leche', 'Almendras', 'Naranja dulce', 'Caramelo'],
    acidity: 3,
    body: 4,
    sweetness: 4,
    price250g: 36,
    oldPrice250g: 42,
    isPromo: true,
    promoLabel: 'PROMO -14%',
    isBestSeller: true,
    isOrganic: true,
    stockCount: 95,
    image: '/images/coffee/prod-caturra.png',
    description:
      'Café 100% Arábica de sombra con certificación orgánica de exportación (USDA Organic & UE). Tostado en curva media para ofrecer una taza limpia, dulce y achocolatada que conquista desde la primera mañana sin amargor astringente.',
    brewingRecommendation:
      'Versátil para cafetera gota a gota, cafetera italiana (Moka), prensa francesa y espresso suave.',
  },
  {
    id: 'espresso-intenso-exportacion',
    slug: 'blend-espresso-intenso-exportacion',
    name: 'Blend Espresso Barista · Crema Intensa',
    shortSubtitle: 'Cusco + Cajamarca · Tueste Medio-Oscuro',
    category: 'espresso',
    categoryLabel: 'Espresso & Cafeteras',
    variety: 'Caturra, Bourbon & Pache',
    originRegion: 'Quillabamba (Cusco) & Jaén',
    farmName: 'Selección Directa Origen Alto',
    altitude: '1,680 msnm',
    process: 'Lavado',
    roast: 'Medio-Oscuro',
    roastIndex: 3,
    scaScore: 85.5,
    exportGrade: 'Especialidad Exportación (85–87.5 SCA)',
    tastingNotes: ['Chocolate bitter 80%', 'Nuez moscada', 'Melaza', 'Crema avellanada'],
    acidity: 2,
    body: 5,
    sweetness: 4,
    price250g: 38,
    isBestSeller: true,
    isOrganic: false,
    stockCount: 120,
    image: '/images/coffee/prod-espresso.png',
    description:
      'Diseñado por nuestros maestros tostadores para máquinas de espresso domésticas, superautomáticas y cafeteras italianas. Genera una crema espesa color avellana atigrada que corta a la perfección con leche en cappuccinos y flat whites.',
    brewingRecommendation:
      'Máquina de Espresso (18g in / 36g out en 27–30s), Cafetera Italiana Moka y Cold Brew concentrado.',
  },
  {
    id: 'typica-cusco-quillabamba',
    slug: 'typica-cusco-quillabamba-natural',
    name: 'Typica Real · Cusco Quillabamba Natural',
    shortSubtitle: 'Valle de La Convención · Perfil Frutal Intenso',
    category: 'especialidad',
    categoryLabel: 'Especialidad de Altura',
    variety: 'Typica Ancestral',
    originRegion: 'Quillabamba, Cusco',
    farmName: 'Finca Valle Sagrado Alto',
    altitude: '1,890 msnm',
    process: 'Natural',
    roast: 'Medio',
    roastIndex: 2,
    scaScore: 87.4,
    exportGrade: 'Especialidad Exportación (85–87.5 SCA)',
    tastingNotes: ['Arándanos', 'Vino tinto suave', 'Chocolate negro', 'Ciruela pasa'],
    acidity: 4,
    body: 4,
    sweetness: 5,
    price250g: 46,
    isOrganic: true,
    stockCount: 31,
    image: '/images/coffee/prod-bourbon.png',
    description:
      'Secado dentro del fruto entero bajo el sol andino de La Convención durante 22 días. Este proceso natural concentra los azúcares de la cereza, regalando una taza exótica con notas de frutos rojos maduros y cuerpo aterciopelado.',
    brewingRecommendation:
      'Ideal para V60, Chemex, Prensa Francesa y Cold Brew frutal.',
  },
  {
    id: 'amazonas-rodriguez-mendoza',
    slug: 'amazonas-rodriguez-de-mendoza-organico',
    name: 'Amazonas Reserva · Rodríguez de Mendoza',
    shortSubtitle: 'Bosque Nuboso · Orgánico Grado Exportación',
    category: 'organico',
    categoryLabel: 'Orgánico Exportación',
    variety: 'Caturra Rojo & Catimor Fino',
    originRegion: 'Rodríguez de Mendoza, Amazonas',
    farmName: 'Finca Neblina Verde',
    altitude: '1,780 msnm',
    process: 'Lavado',
    roast: 'Medio',
    roastIndex: 2,
    scaScore: 86.8,
    exportGrade: 'Grado 1 Exportación Orgánico',
    tastingNotes: ['Mandarina', 'Caña de azúcar', 'Cacao fino', 'Toque herbal limpio'],
    acidity: 4,
    body: 3,
    sweetness: 4,
    price250g: 41,
    isOrganic: true,
    stockCount: 54,
    image: '/images/coffee/prod-caturra.png',
    description:
      'Proveniente de los bosques nubosos de Amazonas, donde la maduración lenta del grano desarrolla una acidez cítrica brillante de mandarina y un dulzor elegante de caña. 100% libre de pesticidas sintéticos.',
    brewingRecommendation:
      'Excelente en métodos de filtro, cafetera americana y prensa francesa.',
  },
  {
    id: 'pack-explorador-3-origenes',
    slug: 'pack-explorador-3-origenes-peru',
    name: 'Pack Explorador · 3 Orígenes del Perú (750g)',
    shortSubtitle: 'Cajamarca Geisha + Villa Rica Bourbon + Chanchamayo Orgánico',
    category: 'packs',
    categoryLabel: 'Packs & Promos',
    variety: 'Geisha, Bourbon & Caturra',
    originRegion: 'Cajamarca · Pasco · Junín',
    farmName: 'Selección Tostaduría Origen Alto',
    altitude: '1,650 – 1,980 msnm',
    process: 'Lavado',
    roast: 'Medio',
    roastIndex: 2,
    scaScore: 88.0,
    exportGrade: 'Especialidad Exportación (85–87.5 SCA)',
    tastingNotes: ['Floral jazmín', 'Panela y cereza', 'Chocolate y almendras'],
    acidity: 4,
    body: 4,
    sweetness: 5,
    price250g: 119,
    oldPrice250g: 153,
    isPromo: true,
    promoLabel: 'AHORRA S/ 34 · -22%',
    isBestSeller: true,
    isOrganic: true,
    isPack: true,
    packContents: [
      '1 bolsa 250g Geisha San Ignacio (89.5 pts SCA)',
      '1 bolsa 250g Bourbon Rojo Villa Rica Honey (88.2 pts SCA)',
      '1 bolsa 250g Caturra Orgánico Chanchamayo (86.0 pts SCA)',
      'Guía impresa de extracción y receta por método',
    ],
    stockCount: 25,
    image: '/images/coffee/prod-pack-tasting.png',
    description:
      'El pack favorito para descubrir por qué el café peruano de exportación domina las competencias internacionales. Incluye 3 bolsas recién tostadas de 250g (750g en total) con tu tipo de molienda elegida y envío prioritario.',
    brewingRecommendation:
      'Selecciona tu molienda preferida y aplicaremos el calibre exacto a las 3 bolsas del pack.',
  },
  {
    id: 'pack-barista-espresso-1kg',
    slug: 'pack-barista-casa-espresso-1kg',
    name: 'Pack Barista Casa · 2×500g Espresso + Orgánico',
    shortSubtitle: '1 kg Total de Tueste Fresco · Envío Gratis Lima',
    category: 'packs',
    categoryLabel: 'Packs & Promos',
    variety: 'Blend Espresso + Caturra Orgánico',
    originRegion: 'Cusco · Cajamarca · Chanchamayo',
    farmName: 'Selección Directa Origen Alto',
    altitude: '1,650 – 1,750 msnm',
    process: 'Lavado',
    roast: 'Medio-Oscuro',
    roastIndex: 3,
    scaScore: 86.0,
    exportGrade: 'Especialidad Exportación (85–87.5 SCA)',
    tastingNotes: ['Chocolate bitter', 'Avellana', 'Caramelo cremoso'],
    acidity: 3,
    body: 5,
    sweetness: 4,
    price250g: 129,
    oldPrice250g: 162,
    isPromo: true,
    promoLabel: 'ENVÍO GRATIS · -20%',
    isPack: true,
    packContents: [
      '1 bolsa 500g Blend Espresso Barista Crema Intensa',
      '1 bolsa 500g Caturra & Typica Chanchamayo Orgánico',
      'Envío gratis incluido en Lima Metropolitana',
    ],
    stockCount: 38,
    image: '/images/coffee/prod-espresso.png',
    description:
      'Pensado para hogares y oficinas que consumen café real todos los días. Combina 500g de nuestro Blend Espresso con 500g de Caturra Orgánico de Chanchamayo, recién tostados bajo pedido con válvula desgasificadora.',
    brewingRecommendation:
      'Ideal para máquinas de espresso, superautomáticas, moka italiana y prensa francesa.',
  },
];

export const PERU_ORIGINS = [
  {
    id: 'cajamarca',
    region: 'San Ignacio & Jaén · Cajamarca',
    altitude: '1,800 – 2,050 msnm',
    varieties: 'Geisha, Bourbon, Caturra',
    profile: 'Floral complejo, acidez cítrica brillante, durazno blanco y miel.',
    exportGrade: 'Micro-lotes 88 – 90+ pts SCA',
    harvest: 'Mayo – Setiembre',
  },
  {
    id: 'villa-rica',
    region: 'Villa Rica · Oxapampa, Pasco',
    altitude: '1,600 – 1,800 msnm',
    varieties: 'Bourbon Rojo, Caturra, Pache',
    profile: 'Cuerpo sedoso, panela caramelizada, frutos rojos y cacao fino.',
    exportGrade: 'Especialidad 86 – 88.5 pts SCA',
    harvest: 'Abril – Agosto',
  },
  {
    id: 'cusco',
    region: 'Quillabamba · La Convención, Cusco',
    altitude: '1,750 – 2,000 msnm',
    varieties: 'Typica Ancestral, Bourbon',
    profile: 'Frutos del bosque, vino suave, chocolate amargo y final prolongado.',
    exportGrade: 'Especialidad 86.5 – 88.5 pts SCA',
    harvest: 'Mayo – Octubre',
  },
  {
    id: 'amazonas',
    region: 'Rodríguez de Mendoza · Amazonas',
    altitude: '1,650 – 1,900 msnm',
    varieties: 'Caturra Rojo, Typica, Catimor Fino',
    profile: 'Mandarina dulce, caña de azúcar, avellana y limpieza cristalina.',
    exportGrade: 'Orgánico Exportación 86 – 87.5 pts SCA',
    harvest: 'Junio – Octubre',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Rodrigo Mendoza',
    city: 'Miraflores, Lima',
    product: 'Geisha San Ignacio 89.5 SCA',
    rating: 5,
    comment:
      'Llego con fecha de tueste de hace 2 días. Al abrir la bolsa el aroma a jazmín inundó la cocina; en V60 se siente idéntico a las notas de durazno que describen.',
  },
  {
    id: 'rev-2',
    name: 'Valeria Paredes',
    city: 'San Isidro, Lima',
    product: 'Pack Explorador · 3 Orígenes',
    rating: 5,
    comment:
      'Excelente calidad de exportación. Pedí molienda para prensa francesa y el calibre vino perfecto, sin sedimentos amargos. El Bourbon Honey de Villa Rica es adictivo.',
  },
  {
    id: 'rev-3',
    name: 'Carlos Echevarría',
    city: 'Surco, Lima',
    product: 'Blend Espresso Barista',
    rating: 5,
    comment:
      'Tengo una máquina de espresso en casa y por fin encontré un grano peruano fresco que saca crema gruesa y sabor a chocolate bitter real sin sabor a quemado.',
  },
];
