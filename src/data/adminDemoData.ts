import { GrindOption, WeightOption } from './coffeeData';

export type OrderStatus = 'Pendiente' | 'En Tueste' | 'En Camino' | 'Entregado' | 'Cancelado';

export interface OrderLineItem {
  productId: string;
  name: string;
  weight: WeightOption | 'Pack';
  grind: GrindOption;
  quantity: number;
  unitPrice: number;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  paymentMethod: 'Yape / Plin' | 'Tarjeta Crédito/Débito' | 'Transferencia BCP/BBVA';
  status: OrderStatus;
  courier: string;
  trackingCode: string;
  items: OrderLineItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  notes?: string;
}

export const ORDER_STATUS_LIST: OrderStatus[] = [
  'Pendiente',
  'En Tueste',
  'En Camino',
  'Entregado',
  'Cancelado',
];

export const COURIER_OPTIONS: string[] = [
  'Motorizado Lima Express',
  'Olva Courier Nacional',
  'Shalom Cargo Provincias',
  'Recojo en Tostaduría Miraflores',
];

export const DEMO_IMAGE_PRESETS: { label: string; url: string }[] = [
  { label: 'Bolsa Geisha Carbón', url: '/images/coffee/prod-geisha.png' },
  { label: 'Bolsa Bourbon Terracota', url: '/images/coffee/prod-bourbon.png' },
  { label: 'Bolsa Caturra Orgánico', url: '/images/coffee/prod-caturra.png' },
  { label: 'Bolsa Espresso Intenso', url: '/images/coffee/prod-espresso.png' },
  { label: 'Pack Degustación 3 Orígenes', url: '/images/coffee/prod-pack-tasting.png' },
  { label: 'Tostaduría Editorial', url: '/images/coffee/hero-roastery.png' },
  { label: 'Vertido V60 Barista', url: '/images/coffee/hero-pour-over.png' },
  { label: 'Cafetal Andino', url: '/images/coffee/origin-andes.png' },
];

export const INITIAL_DEMO_ORDERS: DemoOrder[] = [
  {
    id: 'OA-2026-84921',
    createdAt: '29 Nov 2026 · 19:45',
    customerName: 'Valeria Paredes Quispe',
    phone: '+51 987 412 309',
    email: 'valeria.paredes@gmail.com',
    district: 'Miraflores',
    address: 'Av. Angamos Oeste 640, Dpto. 802',
    paymentMethod: 'Yape / Plin',
    status: 'Pendiente',
    courier: 'Motorizado Lima Express',
    trackingCode: 'OA-LIM-84921',
    items: [
      {
        productId: 'pack-explorador-3-origenes',
        name: 'Pack Explorador · 3 Orígenes del Perú (750g)',
        weight: 'Pack',
        grind: 'V60 / Pour Over',
        quantity: 1,
        unitPrice: 119,
      },
      {
        productId: 'geisha-cajamarca-89',
        name: 'Geisha San Ignacio · Micro-lote 89.5 SCA',
        weight: '250g',
        grind: 'Grano Entero',
        quantity: 1,
        unitPrice: 68,
      },
    ],
    subtotal: 187,
    discount: 19,
    shipping: 0,
    total: 168,
    notes: 'Dejar en recepción si no contesto. Cupón CAFE10 aplicado.',
  },
  {
    id: 'OA-2026-84918',
    createdAt: '29 Nov 2026 · 16:12',
    customerName: 'Rodrigo Mendoza Silva',
    phone: '+51 992 104 887',
    email: 'rmendoza@estudioarq.pe',
    district: 'San Isidro',
    address: 'Calle Los Laureles 315, Piso 4',
    paymentMethod: 'Tarjeta Crédito/Débito',
    status: 'En Tueste',
    courier: 'Motorizado Lima Express',
    trackingCode: 'OA-LIM-84918',
    items: [
      {
        productId: 'bourbon-rojo-villa-rica',
        name: 'Bourbon Rojo · Villa Rica Honey Dorado',
        weight: '500g',
        grind: 'Prensa Francesa',
        quantity: 2,
        unitPrice: 91,
      },
    ],
    subtotal: 182,
    discount: 0,
    shipping: 0,
    total: 182,
    notes: 'Solicita factura a RUC 20604481290.',
  },
  {
    id: 'OA-2026-84905',
    createdAt: '29 Nov 2026 · 11:30',
    customerName: 'Carlos Echevarría Luna',
    phone: '+51 945 771 203',
    email: 'cechevarria@outlook.com',
    district: 'Santiago de Surco',
    address: 'Jr. Monte Rosa 280, Urb. Chacarilla',
    paymentMethod: 'Yape / Plin',
    status: 'En Camino',
    courier: 'Motorizado Lima Express',
    trackingCode: 'OA-LIM-84905',
    items: [
      {
        productId: 'pack-barista-espresso-1kg',
        name: 'Pack Barista Casa · 2×500g Espresso + Orgánico',
        weight: 'Pack',
        grind: 'Espresso',
        quantity: 1,
        unitPrice: 129,
      },
    ],
    subtotal: 129,
    discount: 0,
    shipping: 0,
    total: 129,
    notes: 'Motorizado salió a las 15:20.',
  },
  {
    id: 'OA-2026-84892',
    createdAt: '28 Nov 2026 · 18:05',
    customerName: 'Lucía Fernández-Baca',
    phone: '+51 974 220 618',
    email: 'lucia.fb@cuscohost.pe',
    district: 'Cusco (Provincia)',
    address: 'Av. El Sol 512 · Agencia Shalom Cusco',
    paymentMethod: 'Transferencia BCP/BBVA',
    status: 'En Camino',
    courier: 'Shalom Cargo Provincias',
    trackingCode: 'SHM-PE-552091',
    items: [
      {
        productId: 'geisha-cajamarca-89',
        name: 'Geisha San Ignacio · Micro-lote 89.5 SCA',
        weight: '500g',
        grind: 'Grano Entero',
        quantity: 2,
        unitPrice: 126,
      },
      {
        productId: 'typica-cusco-quillabamba',
        name: 'Typica Real · Cusco Quillabamba Natural',
        weight: '250g',
        grind: 'V60 / Pour Over',
        quantity: 1,
        unitPrice: 46,
      },
    ],
    subtotal: 298,
    discount: 0,
    shipping: 0,
    total: 298,
    notes: 'Guía Shalom enviada por WhatsApp.',
  },
  {
    id: 'OA-2026-84874',
    createdAt: '27 Nov 2026 · 10:18',
    customerName: 'Diego Aramburu Torres',
    phone: '+51 966 318 940',
    email: 'diego.aramburu@gmail.com',
    district: 'Barranco',
    address: 'Av. Sáenz Peña 190, Dpto. 301',
    paymentMethod: 'Tarjeta Crédito/Débito',
    status: 'Entregado',
    courier: 'Recojo en Tostaduría Miraflores',
    trackingCode: 'OA-PICK-84874',
    items: [
      {
        productId: 'caturra-organico-chanchamayo',
        name: 'Caturra & Typica · Chanchamayo Orgánico',
        weight: '1kg',
        grind: 'Cafetera Italiana (Moka)',
        quantity: 1,
        unitPrice: 124,
      },
    ],
    subtotal: 124,
    discount: 0,
    shipping: 0,
    total: 124,
    notes: 'Entregado y firmado por titular.',
  },
  {
    id: 'OA-2026-84851',
    createdAt: '26 Nov 2026 · 14:40',
    customerName: 'Mariana Delgado Ríos',
    phone: '+51 951 809 112',
    email: 'mdelgado@arequipa.pe',
    district: 'Arequipa (Provincia)',
    address: 'Calle Mercaderes 224, Cercado Arequipa',
    paymentMethod: 'Yape / Plin',
    status: 'Entregado',
    courier: 'Olva Courier Nacional',
    trackingCode: 'OLV-AQP-78412',
    items: [
      {
        productId: 'amazonas-rodriguez-mendoza',
        name: 'Amazonas Reserva · Rodríguez de Mendoza',
        weight: '500g',
        grind: 'Prensa Francesa',
        quantity: 1,
        unitPrice: 76,
      },
      {
        productId: 'espresso-intenso-exportacion',
        name: 'Blend Espresso Barista · Crema Intensa',
        weight: '250g',
        grind: 'Espresso',
        quantity: 1,
        unitPrice: 38,
      },
    ],
    subtotal: 114,
    discount: 0,
    shipping: 12,
    total: 126,
  },
  {
    id: 'OA-2026-84839',
    createdAt: '25 Nov 2026 · 09:22',
    customerName: 'Javier Soto Morales',
    phone: '+51 981 004 519',
    email: 'jsoto@mail.com',
    district: 'San Borja',
    address: 'Av. San Borja Norte 410',
    paymentMethod: 'Transferencia BCP/BBVA',
    status: 'Cancelado',
    courier: 'Motorizado Lima Express',
    trackingCode: '—',
    items: [
      {
        productId: 'caturra-organico-chanchamayo',
        name: 'Caturra & Typica · Chanchamayo Orgánico',
        weight: '250g',
        grind: 'Grano Entero',
        quantity: 2,
        unitPrice: 36,
      },
    ],
    subtotal: 72,
    discount: 0,
    shipping: 12,
    total: 84,
    notes: 'Cliente reprogramó compra para la próxima semana.',
  },
];
