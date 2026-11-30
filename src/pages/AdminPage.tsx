import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Truck,
  ArrowLeft,
  RotateCcw,
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  XCircle,
  MessageSquare,
  Upload,
  X,
  TrendingUp,
  ShoppingBag,
  Save,
  Copy,
  LayoutGrid,
  List,
  ChevronDown,
  ArrowRight,
  Check,
  MapPin,
} from 'lucide-react';
import { BrandLogoOrigen } from '../components/BrandLogoOrigen';
import { useShop } from '../context/ShopContext';
import {
  CoffeeCategory,
  CoffeeProduct,
  COFFEE_CATEGORIES,
  ExportGrade,
  GRIND_OPTIONS,
  GrindOption,
  RoastLevel,
  WeightOption,
} from '../data/coffeeData';
import {
  COURIER_OPTIONS,
  DEMO_IMAGE_PRESETS,
  DemoOrder,
  ORDER_STATUS_LIST,
  OrderStatus,
} from '../data/adminDemoData';

type AdminTab = 'resumen' | 'productos' | 'pedidos';

interface ProductFormState {
  name: string;
  shortSubtitle: string;
  category: CoffeeCategory;
  variety: string;
  originRegion: string;
  farmName: string;
  altitude: string;
  process: CoffeeProduct['process'];
  roast: RoastLevel;
  scaScore: number;
  exportGrade: ExportGrade;
  tastingNotesText: string;
  price250g: number;
  oldPrice250g: string;
  promoLabel: string;
  stockCount: number;
  isOrganic: boolean;
  isPack: boolean;
  image: string;
  description: string;
  brewingRecommendation: string;
}

const EMPTY_FORM: ProductFormState = {
  name: '',
  shortSubtitle: '',
  category: 'microlotes',
  variety: 'Bourbon Rosado',
  originRegion: 'San Ignacio, Cajamarca',
  farmName: 'Finca Alta Vista',
  altitude: '1,850 msnm',
  process: 'Lavado',
  roast: 'Medio',
  scaScore: 87.5,
  exportGrade: 'Especialidad Exportación (85–87.5 SCA)',
  tastingNotesText: 'Frutos rojos, Panela, Cacao fino',
  price250g: 48,
  oldPrice250g: '',
  promoLabel: '',
  stockCount: 30,
  isOrganic: true,
  isPack: false,
  image: '/images/coffee/prod-bourbon.png',
  description:
    'Lote peruano de altura cosechado a mano y tostado semanalmente bajo curva artesanal para resaltar su dulzor natural y limpieza en taza.',
  brewingRecommendation:
    'Recomendado para V60, Prensa Francesa, Cafetera Italiana (Moka) o Espresso.',
};

const STATUS_BADGE_STYLE: Record<OrderStatus, string> = {
  Pendiente: 'bg-amber-50 text-amber-800 border-amber-200',
  'En Tueste': 'bg-orange-50 text-[#B45309] border-orange-200',
  'En Camino': 'bg-sky-50 text-sky-800 border-sky-200',
  Entregado: 'bg-emerald-50 text-[#1F4E3D] border-emerald-200',
  Cancelado: 'bg-red-50 text-red-700 border-red-200',
};

const TRACKER_STEPS: OrderStatus[] = ['Pendiente', 'En Tueste', 'En Camino', 'Entregado'];

const NEXT_STEP_CONFIG: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  Pendiente: { next: 'En Tueste', label: 'Iniciar Tueste →' },
  'En Tueste': { next: 'En Camino', label: 'Despachar en Camino →' },
  'En Camino': { next: 'Entregado', label: 'Confirmar Entrega ✓' },
};

export const AdminPage: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    adjustStock,
    orders,
    addManualOrder,
    updateOrderStatus,
    updateOrderTracking,
    resetDemoData,
    formatPEN,
    buildWhatsAppUrl,
  } = useShop();

  const [activeTab, setActiveTab] = useState<AdminTab>('resumen');

  // Products view & filters
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [prodSearch, setProdSearch] = useState('');
  const [prodCatFilter, setProdCatFilter] = useState<string>('todos');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Inline quick price edit
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState<string>('');

  // Slide-over Product Drawer
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [showAdvancedFields, setShowAdvancedFields] = useState(false);
  const [formState, setFormState] = useState<ProductFormState>(EMPTY_FORM);

  // Orders state
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | 'Todos'>('Todos');
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [trackingDraft, setTrackingDraft] = useState('');
  const [courierDraft, setCourierDraft] = useState('');

  // Manual Order Modal
  const [isManualOrderOpen, setIsManualOrderOpen] = useState(false);
  const [manualCustomer, setManualCustomer] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualDistrict, setManualDistrict] = useState('Miraflores');
  const [manualAddress, setManualAddress] = useState('');
  const [manualPayment, setManualPayment] = useState<DemoOrder['paymentMethod']>('Yape / Plin');
  const [manualProductId, setManualProductId] = useState(products[0]?.id || '');
  const [manualWeight, setManualWeight] = useState<WeightOption>('250g');
  const [manualGrind, setManualGrind] = useState<GrindOption>('Grano Entero');
  const [manualQty, setManualQty] = useState(1);
  const [manualNotes, setManualNotes] = useState('');

  // --- Computed KPIs ---
  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelado').reduce((acc, o) => acc + o.total, 0),
    [orders]
  );

  const activeOrders = useMemo(
    () =>
      orders.filter(
        (o) => o.status === 'Pendiente' || o.status === 'En Tueste' || o.status === 'En Camino'
      ),
    [orders]
  );

  const totalStockUnits = useMemo(
    () => products.reduce((acc, p) => acc + p.stockCount, 0),
    [products]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stockCount < 25).sort((a, b) => a.stockCount - b.stockCount),
    [products]
  );

  // --- Filtered Products ---
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (prodCatFilter !== 'todos' && p.category !== prodCatFilter) return false;
      if (onlyLowStock && p.stockCount >= 25) return false;
      if (prodSearch.trim()) {
        const q = prodSearch.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.originRegion.toLowerCase().includes(q) ||
          p.variety.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, prodCatFilter, onlyLowStock, prodSearch]);

  // --- Filtered Orders ---
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (orderStatusFilter !== 'Todos' && o.status !== orderStatusFilter) return false;
      if (orderSearch.trim()) {
        const q = orderSearch.toLowerCase();
        return (
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.district.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  const selectedOrder: DemoOrder | undefined =
    orders.find((o) => o.id === selectedOrderId) || filteredOrders[0] || orders[0];

  // Keep tracking & courier inputs synced with selected order or resets
  useEffect(() => {
    if (selectedOrder) {
      setTrackingDraft(selectedOrder.trackingCode);
      setCourierDraft(selectedOrder.courier);
    }
  }, [selectedOrder?.id, selectedOrder?.trackingCode, selectedOrder?.courier]);

  // --- Product Handlers ---
  const openCreateDrawer = () => {
    setEditingProductId(null);
    setFormState(EMPTY_FORM);
    setShowAdvancedFields(false);
    setIsDrawerOpen(true);
  };

  const openEditDrawer = (p: CoffeeProduct) => {
    setEditingProductId(p.id);
    setFormState({
      name: p.name,
      shortSubtitle: p.shortSubtitle,
      category: p.category,
      variety: p.variety,
      originRegion: p.originRegion,
      farmName: p.farmName,
      altitude: p.altitude,
      process: p.process,
      roast: p.roast,
      scaScore: p.scaScore,
      exportGrade: p.exportGrade,
      tastingNotesText: p.tastingNotes.join(', '),
      price250g: p.price250g,
      oldPrice250g: p.oldPrice250g ? String(p.oldPrice250g) : '',
      promoLabel: p.promoLabel || '',
      stockCount: p.stockCount,
      isOrganic: Boolean(p.isOrganic),
      isPack: Boolean(p.isPack),
      image: p.image,
      description: p.description,
      brewingRecommendation: p.brewingRecommendation,
    });
    setShowAdvancedFields(true);
    setIsDrawerOpen(true);
  };

  const handleDuplicateProduct = (p: CoffeeProduct) => {
    const { id: _id, slug: _slug, ...rest } = p;
    addProduct({
      ...rest,
      name: `${p.name} (Copia)`,
    });
  };

  const handleSaveInlinePrice = (productId: string) => {
    const parsed = Number(priceDraft);
    if (parsed > 0) {
      updateProduct(productId, { price250g: parsed });
    }
    setEditingPriceId(null);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormState((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const catObj = COFFEE_CATEGORIES.find((c) => c.id === formState.category);
    const roastIndexMap: Record<RoastLevel, 1 | 2 | 3 | 4> = {
      Claro: 1,
      Medio: 2,
      'Medio-Oscuro': 3,
      Oscuro: 4,
    };
    const parsedOld = Number(formState.oldPrice250g);
    const notesArr = formState.tastingNotesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Omit<CoffeeProduct, 'id' | 'slug'> = {
      name: formState.name.trim(),
      shortSubtitle:
        formState.shortSubtitle.trim() ||
        `${formState.originRegion} · Tueste ${formState.roast}`,
      category: formState.category,
      categoryLabel: catObj?.label || 'Especialidad de Altura',
      variety: formState.variety.trim(),
      originRegion: formState.originRegion.trim(),
      farmName: formState.farmName.trim(),
      altitude: formState.altitude.trim(),
      process: formState.process,
      roast: formState.roast,
      roastIndex: roastIndexMap[formState.roast],
      scaScore: Number(formState.scaScore) || 86,
      exportGrade: formState.exportGrade,
      tastingNotes: notesArr.length > 0 ? notesArr : ['Chocolate', 'Caramelo', 'Nuez'],
      acidity: 4,
      body: 4,
      sweetness: 4,
      price250g: Number(formState.price250g) || 40,
      oldPrice250g: parsedOld > 0 ? parsedOld : undefined,
      isPromo: Boolean(formState.promoLabel.trim()) || parsedOld > 0,
      promoLabel: formState.promoLabel.trim() || undefined,
      isBestSeller: false,
      isOrganic: formState.isOrganic,
      isPack: formState.isPack,
      stockCount: Math.max(0, Number(formState.stockCount) || 0),
      image: formState.image.trim() || '/images/coffee/prod-bourbon.png',
      description: formState.description.trim(),
      brewingRecommendation: formState.brewingRecommendation.trim(),
    };

    if (editingProductId) {
      updateProduct(editingProductId, payload);
    } else {
      addProduct(payload);
    }
    setIsDrawerOpen(false);
  };

  // --- Manual Order Submit ---
  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const targetProd = products.find((p) => p.id === manualProductId) || products[0];
    if (!targetProd) return;
    const created = addManualOrder({
      customerName: manualCustomer,
      phone: manualPhone,
      district: manualDistrict,
      address: manualAddress,
      paymentMethod: manualPayment,
      productId: targetProd.id,
      quantity: manualQty,
      weight: targetProd.isPack ? 'Pack' : manualWeight,
      grind: manualGrind,
      notes: manualNotes,
    });
    if (created) {
      setSelectedOrderId(created.id);
      setOrderStatusFilter('Todos');
      setIsManualOrderOpen(false);
      setManualCustomer('');
      setManualPhone('');
      setManualAddress('');
      setManualNotes('');
      setManualQty(1);
    }
  };

  const handleNotifyCustomerWhatsApp = (order: DemoOrder) => {
    const cleanPhone = order.phone.replace(/[^0-9]/g, '');
    const msg = `Hola ${order.customerName}, te saludamos de ORIGEN ALTO. Tu pedido ${order.id} está actualmente en estado: *${order.status}*.\nCourier: ${order.courier}\nCódigo de seguimiento: ${order.trackingCode}\n¡Gracias por elegir café peruano de exportación!`;
    window.open(
      cleanPhone
        ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`
        : buildWhatsAppUrl(msg),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29211B] flex flex-col lg:flex-row text-left">
      {/* LEFT SIDEBAR */}
      <aside className="w-full lg:w-64 bg-[#1A120B] text-white shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800">
        <div className="p-5 space-y-6">
          <div className="flex items-center justify-between lg:justify-start gap-3">
            <div className="flex items-center gap-3">
              <BrandLogoOrigen className="w-10 h-10 shrink-0" light size={40} />
              <div className="leading-tight">
                <span className="font-extrabold text-base tracking-tight text-white block">
                  ORIGEN ALTO
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] block">
                  Panel de Gestión Demo
                </span>
              </div>
            </div>

            <Link
              to="/"
              className="lg:hidden px-3 py-1.5 rounded-md bg-white/10 text-xs font-bold text-white"
            >
              ← Tienda
            </Link>
          </div>

          <nav className="grid grid-cols-3 lg:grid-cols-1 gap-2 text-xs sm:text-sm font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('resumen')}
              className={`px-3.5 py-3 rounded-lg flex items-center justify-center lg:justify-start gap-3 transition-colors cursor-pointer ${
                activeTab === 'resumen'
                  ? 'bg-[#B45309] text-white'
                  : 'text-stone-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard size={17} />
              <span>Inicio</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('productos')}
              className={`px-3.5 py-3 rounded-lg flex items-center justify-center lg:justify-start gap-3 transition-colors cursor-pointer ${
                activeTab === 'productos'
                  ? 'bg-[#B45309] text-white'
                  : 'text-stone-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Package size={17} />
              <span>Catálogo y Stock</span>
              <span className="hidden lg:inline-flex ml-auto px-2 py-0.5 rounded bg-white/15 text-[11px] num-tabular">
                {products.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pedidos')}
              className={`px-3.5 py-3 rounded-lg flex items-center justify-center lg:justify-start gap-3 transition-colors cursor-pointer ${
                activeTab === 'pedidos'
                  ? 'bg-[#B45309] text-white'
                  : 'text-stone-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Truck size={17} />
              <span>Pedidos</span>
              <span className="hidden lg:inline-flex ml-auto px-2 py-0.5 rounded bg-[#F59E0B] text-[#1A120B] text-[11px] font-extrabold num-tabular">
                {activeOrders.length}
              </span>
            </button>
          </nav>
        </div>

        <div className="hidden lg:block p-5 border-t border-stone-800 space-y-3">
          <div className="p-3.5 rounded-lg bg-[#26180F] border border-stone-800 text-xs text-stone-300 space-y-1">
            <span className="font-extrabold text-[#F59E0B] block uppercase tracking-wider text-[10px]">
              Sincronizado en Vivo
            </span>
            <p className="leading-relaxed text-stone-400 text-[11px]">
              Todo lo que edites o subas aquí se actualiza al instante en la tienda pública.
            </p>
          </div>
          <Link
            to="/"
            className="w-full py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Ver Tienda en Vivo</span>
          </Link>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#E7E1D8] px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B45309] block">
              Tostaduría Origen Alto · Administración
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A120B]">
              {activeTab === 'resumen' && 'Bienvenido, ¿qué deseas gestionar hoy?'}
              {activeTab === 'productos' && 'Catálogo, Precios y Stock'}
              {activeTab === 'pedidos' && 'Seguimiento y Despacho de Pedidos'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={resetDemoData}
              className="px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] hover:bg-stone-200 border border-[#E7E1D8] text-xs font-bold text-[#29211B] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw size={14} />
              <span>Restaurar Datos Demo</span>
            </button>
            <Link
              to="/tienda"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-lg bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold items-center gap-1.5 transition-colors"
            >
              <ExternalLink size={14} />
              <span>Abrir Tienda</span>
            </Link>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="p-6 lg:p-8 flex-1 space-y-6">
          {/* ================= TAB 1: INICIO ================= */}
          {activeTab === 'resumen' && (
            <>
              {/* Quick-Action Hero Strip */}
              <div className="bg-[#1A120B] text-white rounded-xl p-6 border border-stone-800 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F59E0B] block">
                    Acciones Rápidas
                  </span>
                  <p className="text-base sm:text-lg font-extrabold text-white">
                    Hoy tienes {activeOrders.length} pedidos activos por atender y{' '}
                    {lowStockProducts.length} café(s) con stock bajo.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('productos');
                      openCreateDrawer();
                    }}
                    className="px-4 py-3 rounded-lg bg-[#B45309] hover:bg-[#D97706] text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Plus size={15} />
                    <span>Subir Nuevo Café</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOrderStatusFilter('Pendiente');
                      setActiveTab('pedidos');
                    }}
                    className="px-4 py-3 rounded-lg bg-white text-[#1A120B] hover:bg-amber-50 text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Truck size={15} className="text-[#B45309]" />
                    <span>Atender Pedidos ({activeOrders.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOnlyLowStock(true);
                      setActiveTab('productos');
                    }}
                    className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <AlertTriangle size={15} className="text-[#F59E0B]" />
                    <span>Ver Stock Bajo ({lowStockProducts.length})</span>
                  </button>
                </div>
              </div>

              {/* 4 Spacious KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-[#E7E1D8] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-stone-500">
                    <span>Ventas Confirmadas</span>
                    <TrendingUp size={18} className="text-[#1F4E3D]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] num-tabular">
                    {formatPEN(totalRevenue)}
                  </div>
                  <span className="text-xs font-semibold text-[#1F4E3D] block">
                    {orders.filter((o) => o.status !== 'Cancelado').length} órdenes válidas
                  </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-[#E7E1D8] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-stone-500">
                    <span>Pedidos por Despachar</span>
                    <Truck size={18} className="text-[#B45309]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] num-tabular">
                    {activeOrders.length}
                  </div>
                  <span className="text-xs font-semibold text-[#5C4F46] block">
                    Pendientes, en tueste o en ruta
                  </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-[#E7E1D8] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-stone-500">
                    <span>Catálogo & Stock</span>
                    <ShoppingBag size={18} className="text-[#1A120B]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] num-tabular">
                    {products.length} · {totalStockUnits} u.
                  </div>
                  <span className="text-xs font-semibold text-[#5C4F46] block">
                    Cafés y packs en tienda
                  </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-[#E7E1D8] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-stone-500">
                    <span>Alertas de Stock</span>
                    <AlertTriangle size={18} className="text-[#B45309]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#B45309] num-tabular">
                    {lowStockProducts.length}
                  </div>
                  <span className="text-xs font-semibold text-[#5C4F46] block">
                    Con menos de 25 bolsas
                  </span>
                </div>
              </div>

              {/* Order Pipeline Overview */}
              <div className="bg-white rounded-xl border border-[#E7E1D8] p-5 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-stone-500 block">
                  Estado Actual de tus Pedidos (Haz clic para filtrar)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {TRACKER_STEPS.map((st) => {
                    const count = orders.filter((o) => o.status === st).length;
                    const pct = orders.length > 0 ? Math.round((count / orders.length) * 100) : 0;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setOrderStatusFilter(st);
                          setActiveTab('pedidos');
                        }}
                        className="p-4 rounded-lg bg-[#FAF8F5] hover:bg-amber-50/50 border border-[#E7E1D8] hover:border-[#B45309] text-left space-y-2 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#1A120B]">{st}</span>
                          <span className="text-lg font-extrabold text-[#B45309] num-tabular">
                            {count}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#B45309]"
                            style={{ width: `${Math.max(pct, count > 0 ? 18 : 0)}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2-Column Action Area */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Active Orders with 1-Click Next Step */}
                <div className="lg:col-span-7 bg-white rounded-xl border border-[#E7E1D8] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#1A120B]">
                      Pedidos que Requieren Atención
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderStatusFilter('Todos');
                        setActiveTab('pedidos');
                      }}
                      className="text-xs font-extrabold text-[#B45309] hover:underline cursor-pointer"
                    >
                      Ver todos ({orders.length}) →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activeOrders.slice(0, 4).map((o) => {
                      const nextCfg = NEXT_STEP_CONFIG[o.status];
                      return (
                        <div
                          key={o.id}
                          className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-extrabold text-[#1A120B]">
                                {o.customerName}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded border text-[10px] font-extrabold ${
                                  STATUS_BADGE_STYLE[o.status]
                                }`}
                              >
                                {o.status}
                              </span>
                            </div>
                            <span className="text-xs text-[#5C4F46] block">
                              {o.id} · {o.district} ·{' '}
                              <strong className="text-[#1A120B] num-tabular">
                                {formatPEN(o.total)}
                              </strong>
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {nextCfg && (
                              <button
                                type="button"
                                onClick={() => updateOrderStatus(o.id, nextCfg.next)}
                                className="px-3.5 py-2 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold cursor-pointer transition-colors"
                              >
                                {nextCfg.label}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedOrderId(o.id);
                                setActiveTab('pedidos');
                              }}
                              className="px-3 py-2 rounded-md bg-white border border-[#E7E1D8] hover:border-[#1A120B] text-xs font-bold text-[#29211B] cursor-pointer"
                            >
                              Detalle
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Visual Quick Restock */}
                <div className="lg:col-span-5 bg-white rounded-xl border border-[#E7E1D8] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#1A120B]">
                      Reposición Rápida de Stock
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('productos')}
                      className="text-xs font-extrabold text-[#B45309] hover:underline cursor-pointer"
                    >
                      Ver catálogo →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {[...products]
                      .sort((a, b) => a.stockCount - b.stockCount)
                      .slice(0, 4)
                      .map((p) => (
                        <div
                          key={p.id}
                          className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] flex items-center gap-3"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-11 h-11 rounded-md object-cover border border-[#E7E1D8] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="text-xs font-extrabold text-[#1A120B] block truncate">
                              {p.name}
                            </span>
                            <span
                              className={`text-xs font-bold ${
                                p.stockCount < 25 ? 'text-[#B45309]' : 'text-[#1F4E3D]'
                              }`}
                            >
                              {p.stockCount} bolsas disponibles
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => adjustStock(p.id, 10)}
                              className="px-2.5 py-1.5 rounded bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold cursor-pointer transition-colors"
                            >
                              +10
                            </button>
                            <button
                              type="button"
                              onClick={() => adjustStock(p.id, 25)}
                              className="px-2.5 py-1.5 rounded bg-white hover:bg-stone-100 border border-[#E7E1D8] text-[#1A120B] text-xs font-extrabold cursor-pointer"
                            >
                              +25
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================= TAB 2: CATÁLOGO Y STOCK ================= */}
          {activeTab === 'productos' && (
            <div className="space-y-5">
              {/* Friendly Toolbar */}
              <div className="bg-white p-4 rounded-xl border border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 flex-1">
                  <div className="relative w-full sm:w-64">
                    <Search
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="text"
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      placeholder="Buscar café, origen o variedad..."
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg"
                    />
                  </div>

                  <select
                    value={prodCatFilter}
                    onChange={(e) => setProdCatFilter(e.target.value)}
                    className="px-3 py-2.5 text-xs sm:text-sm font-bold bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg cursor-pointer"
                  >
                    {COFFEE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  <label className="inline-flex items-center gap-2 text-xs font-bold text-[#29211B] cursor-pointer px-2">
                    <input
                      type="checkbox"
                      checked={onlyLowStock}
                      onChange={(e) => setOnlyLowStock(e.target.checked)}
                      className="accent-[#B45309] w-4 h-4"
                    />
                    <span>Solo stock bajo (&lt;25)</span>
                  </label>
                </div>

                <div className="flex items-center gap-2.5">
                  {/* View Switcher */}
                  <div className="inline-flex bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('cards')}
                      className={`px-3 py-1.5 rounded-md text-xs font-extrabold flex items-center gap-1.5 cursor-pointer ${
                        viewMode === 'cards'
                          ? 'bg-[#1A120B] text-white'
                          : 'text-[#5C4F46] hover:text-[#1A120B]'
                      }`}
                    >
                      <LayoutGrid size={14} />
                      <span>Tarjetas</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      className={`px-3 py-1.5 rounded-md text-xs font-extrabold flex items-center gap-1.5 cursor-pointer ${
                        viewMode === 'table'
                          ? 'bg-[#1A120B] text-white'
                          : 'text-[#5C4F46] hover:text-[#1A120B]'
                      }`}
                    >
                      <List size={14} />
                      <span>Tabla</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={openCreateDrawer}
                    className="px-4 py-2.5 rounded-lg bg-[#B45309] hover:bg-[#1A120B] text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus size={15} />
                    <span>Subir Nuevo Café</span>
                  </button>
                </div>
              </div>

              {/* VISUAL CARDS VIEW (Client-friendly default) */}
              {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-xl border border-[#E7E1D8] overflow-hidden flex flex-col justify-between"
                    >
                      <div className="p-4 flex gap-4 items-start border-b border-stone-100">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-20 h-20 rounded-lg object-cover border border-[#E7E1D8] shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                              {p.scaScore} pts SCA
                            </span>
                            {p.isOrganic && (
                              <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[#1F4E3D] text-[10px] font-extrabold">
                                Orgánico
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-extrabold text-[#1A120B] leading-snug line-clamp-2">
                            {p.name}
                          </h3>
                          <p className="text-xs text-[#5C4F46] truncate">
                            {p.originRegion} · Tueste {p.roast}
                          </p>
                        </div>
                      </div>

                      {/* Quick Price & Stock Bar */}
                      <div className="p-4 bg-[#FAF8F5] space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase text-stone-500 block">
                              Precio 250g (clic para editar)
                            </span>
                            {editingPriceId === p.id ? (
                              <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-xs font-extrabold">S/</span>
                                <input
                                  type="number"
                                  value={priceDraft}
                                  onChange={(e) => setPriceDraft(e.target.value)}
                                  className="w-20 px-2 py-1 text-sm font-extrabold bg-white border border-[#B45309] rounded"
                                  autoFocus
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSaveInlinePrice(p.id)}
                                  className="p-1.5 rounded bg-[#1F4E3D] text-white cursor-pointer"
                                  aria-label="Guardar precio"
                                >
                                  <Check size={13} />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingPriceId(p.id);
                                  setPriceDraft(String(p.price250g));
                                }}
                                className="text-lg font-extrabold text-[#1A120B] hover:text-[#B45309] inline-flex items-center gap-1.5 cursor-pointer num-tabular"
                              >
                                <span>{formatPEN(p.price250g)}</span>
                                <Pencil size={12} className="text-stone-400" />
                              </button>
                            )}
                          </div>

                          <div className="text-right">
                            <span className="text-[10px] font-bold uppercase text-stone-500 block mb-1">
                              Stock Disponible
                            </span>
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, -1)}
                                className="w-7 h-7 rounded bg-white border border-[#E7E1D8] hover:border-[#1A120B] font-extrabold cursor-pointer"
                              >
                                -
                              </button>
                              <span
                                className={`min-w-12 text-center px-2 py-1 rounded text-xs font-extrabold num-tabular whitespace-nowrap border ${
                                  p.stockCount === 0
                                    ? 'bg-red-50 text-red-700 border-red-200'
                                    : p.stockCount < 25
                                    ? 'bg-amber-50 text-[#B45309] border-amber-200'
                                    : 'bg-emerald-50 text-[#1F4E3D] border-emerald-200'
                                }`}
                              >
                                {p.stockCount} u.
                              </span>
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, 1)}
                                className="w-7 h-7 rounded bg-white border border-[#E7E1D8] hover:border-[#1A120B] font-extrabold cursor-pointer"
                              >
                                +
                              </button>
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, 10)}
                                className="px-2 py-1 rounded bg-[#1A120B] text-white text-[11px] font-extrabold cursor-pointer"
                              >
                                +10
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Card Footer Actions */}
                        <div className="pt-2.5 border-t border-[#E7E1D8] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openEditDrawer(p)}
                            className="flex-1 py-2 px-3 rounded-md bg-white hover:bg-[#1A120B] hover:text-white border border-[#E7E1D8] text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Pencil size={13} />
                            <span>Editar Ficha</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDuplicateProduct(p)}
                            className="p-2 rounded-md bg-white hover:bg-stone-100 border border-[#E7E1D8] text-stone-700 cursor-pointer"
                            title="Duplicar producto"
                          >
                            <Copy size={14} />
                          </button>

                          <Link
                            to={`/producto/${p.slug}`}
                            className="p-2 rounded-md bg-white hover:bg-stone-100 border border-[#E7E1D8] text-stone-700"
                            title="Ver en tienda"
                          >
                            <ExternalLink size={14} />
                          </Link>

                          {confirmDeleteId === p.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                deleteProduct(p.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-3 py-2 rounded-md bg-red-600 text-white text-xs font-extrabold cursor-pointer"
                            >
                              ¿Borrar?
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(p.id)}
                              className="p-2 rounded-md bg-white hover:bg-red-50 border border-[#E7E1D8] text-red-600 cursor-pointer"
                              title="Eliminar producto"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* COMPACT TABLE VIEW */
                <div className="bg-white rounded-xl border border-[#E7E1D8] overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr className="bg-[#FAF8F5] border-b border-[#E7E1D8] text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                        <th className="py-3.5 px-4">Producto & Origen</th>
                        <th className="py-3.5 px-3">Categoría / SCA</th>
                        <th className="py-3.5 px-3">Precio 250g</th>
                        <th className="py-3.5 px-3">Stock</th>
                        <th className="py-3.5 px-4 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#FAF8F5]/70">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-12 h-12 rounded-md object-cover border border-[#E7E1D8] shrink-0"
                              />
                              <div>
                                <span className="font-extrabold text-[#1A120B] block text-sm">
                                  {p.name}
                                </span>
                                <span className="text-xs text-[#5C4F46] block">
                                  {p.originRegion} · {p.altitude}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-bold text-[#1A120B] block">{p.categoryLabel}</span>
                            <span className="text-[11px] font-extrabold text-[#B45309]">
                              {p.scaScore} pts SCA
                            </span>
                          </td>
                          <td className="py-3 px-3 num-tabular font-extrabold text-sm text-[#1A120B]">
                            {formatPEN(p.price250g)}
                          </td>
                          <td className="py-3 px-3">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, -1)}
                                className="w-7 h-7 rounded border border-[#E7E1D8] bg-white font-extrabold cursor-pointer"
                              >
                                -
                              </button>
                              <span className="min-w-12 text-center font-extrabold num-tabular">
                                {p.stockCount} u.
                              </span>
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, 1)}
                                className="w-7 h-7 rounded border border-[#E7E1D8] bg-white font-extrabold cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditDrawer(p)}
                                className="px-3 py-1.5 rounded bg-[#FAF8F5] hover:bg-[#1A120B] hover:text-white border border-[#E7E1D8] font-bold cursor-pointer"
                              >
                                Editar
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteProduct(p.id)}
                                className="p-1.5 rounded bg-[#FAF8F5] hover:bg-red-50 border border-[#E7E1D8] text-red-600 cursor-pointer"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: PEDIDOS ================= */}
          {activeTab === 'pedidos' && (
            <div className="space-y-5">
              {/* Filter & Manual Order Bar */}
              <div className="bg-white p-4 rounded-xl border border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['Todos', ...ORDER_STATUS_LIST] as const).map((st) => {
                    const count =
                      st === 'Todos'
                        ? orders.length
                        : orders.filter((o) => o.status === st).length;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderStatusFilter(st)}
                        className={`px-3 py-2 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
                          orderStatusFilter === st
                            ? 'bg-[#1A120B] text-white border-[#1A120B]'
                            : 'bg-[#FAF8F5] text-[#5C4F46] border-[#E7E1D8] hover:border-[#1A120B]'
                        }`}
                      >
                        {st} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-56">
                    <Search
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Buscar #pedido o cliente..."
                      className="w-full pl-8 pr-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsManualOrderOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#B45309] hover:bg-[#1A120B] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus size={14} />
                    <span>Registrar Pedido Manual</span>
                  </button>
                </div>
              </div>

              {/* Master-Detail Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Order List */}
                <div className="lg:col-span-5 bg-white rounded-xl border border-[#E7E1D8] divide-y divide-stone-100 max-h-[680px] overflow-y-auto">
                  {filteredOrders.length === 0 ? (
                    <div className="p-8 text-center text-sm text-stone-500">
                      No hay pedidos en este estado.
                    </div>
                  ) : (
                    filteredOrders.map((o) => {
                      const active = selectedOrder?.id === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setSelectedOrderId(o.id)}
                          className={`w-full text-left p-4 transition-colors cursor-pointer space-y-1.5 ${
                            active
                              ? 'bg-[#FAF8F5] border-l-4 border-l-[#B45309]'
                              : 'hover:bg-[#FAF8F5]/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[#1A120B]">{o.id}</span>
                            <span
                              className={`px-2 py-0.5 rounded border text-[10px] font-extrabold ${
                                STATUS_BADGE_STYLE[o.status]
                              }`}
                            >
                              {o.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-[#1A120B] truncate">
                              {o.customerName}
                            </span>
                            <span className="text-sm font-extrabold text-[#1A120B] num-tabular shrink-0">
                              {formatPEN(o.total)}
                            </span>
                          </div>
                          <div className="text-xs text-[#5C4F46] flex items-center justify-between">
                            <span className="flex items-center gap-1">
                              <MapPin size={11} className="text-[#B45309]" />
                              {o.district}
                            </span>
                            <span>{o.items.reduce((a, b) => a + b.quantity, 0)} producto(s)</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Right Order Inspector */}
                {selectedOrder && (
                  <div className="lg:col-span-7 bg-white rounded-xl border border-[#E7E1D8] p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-stone-100">
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309] block">
                          Pedido {selectedOrder.id} · {selectedOrder.createdAt}
                        </span>
                        <h2 className="text-xl font-extrabold text-[#1A120B]">
                          {selectedOrder.customerName}
                        </h2>
                        <span className="text-xs text-[#5C4F46]">
                          Pago: <strong>{selectedOrder.paymentMethod}</strong> ·{' '}
                          {selectedOrder.phone}
                        </span>
                      </div>

                      {/* Big One-Click Next Step CTA */}
                      <div className="flex flex-wrap items-center gap-2">
                        {NEXT_STEP_CONFIG[selectedOrder.status] && (
                          <button
                            type="button"
                            onClick={() =>
                              updateOrderStatus(
                                selectedOrder.id,
                                NEXT_STEP_CONFIG[selectedOrder.status]!.next
                              )
                            }
                            className="px-4 py-2.5 rounded-lg bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
                          >
                            {NEXT_STEP_CONFIG[selectedOrder.status]!.label}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleNotifyCustomerWhatsApp(selectedOrder)}
                          className="px-3.5 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <MessageSquare size={14} />
                          <span>WhatsApp</span>
                        </button>
                      </div>
                    </div>

                    {/* Interactive 4-Step Progress Tracker */}
                    {selectedOrder.status === 'Cancelado' ? (
                      <div className="p-4 rounded-lg bg-red-50 border border-red-200 flex items-center justify-between text-xs font-bold text-red-700">
                        <span className="flex items-center gap-2">
                          <XCircle size={18} />
                          Este pedido fue cancelado.
                        </span>
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(selectedOrder.id, 'Pendiente')}
                          className="px-3 py-1.5 rounded bg-white border border-red-200 text-red-700 cursor-pointer"
                        >
                          Reactivar Pedido
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 block">
                          Haz clic en cualquier etapa para cambiar el estado
                        </span>
                        <div className="grid grid-cols-4 gap-2">
                          {TRACKER_STEPS.map((step, idx) => {
                            const currentIdx = TRACKER_STEPS.indexOf(selectedOrder.status);
                            const completed = idx <= currentIdx;
                            return (
                              <button
                                key={step}
                                type="button"
                                onClick={() => updateOrderStatus(selectedOrder.id, step)}
                                className={`p-3 rounded-lg border text-center space-y-1 cursor-pointer transition-colors ${
                                  completed
                                    ? 'bg-[#1A120B] text-white border-[#1A120B]'
                                    : 'bg-[#FAF8F5] text-stone-500 border-[#E7E1D8] hover:border-[#1A120B]'
                                }`}
                              >
                                <div className="flex justify-center">
                                  {step === 'Pendiente' && <Clock size={15} />}
                                  {step === 'En Tueste' && <Flame size={15} />}
                                  {step === 'En Camino' && <Truck size={15} />}
                                  {step === 'Entregado' && <CheckCircle2 size={15} />}
                                </div>
                                <span className="block text-[11px] font-extrabold">{step}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Courier & Tracking Code Editor */}
                    <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A120B] block">
                        Courier y Código de Seguimiento
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <select
                          value={courierDraft}
                          onChange={(e) => setCourierDraft(e.target.value)}
                          className="sm:col-span-5 px-3 py-2 text-xs font-bold bg-white border border-[#E7E1D8] rounded-md"
                        >
                          {COURIER_OPTIONS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={trackingDraft}
                          onChange={(e) => setTrackingDraft(e.target.value)}
                          placeholder="Código de tracking..."
                          className="sm:col-span-4 px-3 py-2 text-xs font-extrabold bg-white border border-[#E7E1D8] rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateOrderTracking(selectedOrder.id, trackingDraft, courierDraft)
                          }
                          className="sm:col-span-3 px-3 py-2 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Save size={13} />
                          <span>Guardar</span>
                        </button>
                      </div>
                    </div>

                    {/* Delivery Address & Items */}
                    <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] text-xs space-y-1">
                      <span className="text-[10px] font-bold uppercase text-stone-400 block">
                        Dirección de Entrega
                      </span>
                      <span className="font-extrabold text-[#1A120B] block">
                        {selectedOrder.district} — {selectedOrder.address}
                      </span>
                      {selectedOrder.notes && (
                        <span className="text-[#B45309] font-semibold block pt-0.5">
                          Nota: {selectedOrder.notes}
                        </span>
                      )}
                    </div>

                    <div className="border border-[#E7E1D8] rounded-lg overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#FAF8F5] border-b border-[#E7E1D8] text-[10px] font-extrabold uppercase text-stone-500">
                          <tr>
                            <th className="py-2.5 px-3 text-left">Café / Pack</th>
                            <th className="py-2.5 px-3 text-center">Cant.</th>
                            <th className="py-2.5 px-3 text-right">Subtotal</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                          {selectedOrder.items.map((item, i) => (
                            <tr key={i}>
                              <td className="py-2.5 px-3">
                                <span className="font-extrabold text-[#1A120B] block">
                                  {item.name}
                                </span>
                                <span className="text-[11px] text-stone-500">
                                  {item.weight} · {item.grind}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-center font-extrabold num-tabular">
                                {item.quantity}
                              </td>
                              <td className="py-2.5 px-3 text-right font-extrabold num-tabular">
                                {formatPEN(item.unitPrice * item.quantity)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="bg-[#FAF8F5] px-4 py-3 border-t border-[#E7E1D8] flex items-center justify-between text-xs">
                        {selectedOrder.status !== 'Cancelado' ? (
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(selectedOrder.id, 'Cancelado')}
                            className="text-red-600 hover:underline font-bold cursor-pointer"
                          >
                            Cancelar Pedido
                          </button>
                        ) : (
                          <span />
                        )}
                        <span className="text-base font-extrabold text-[#1A120B] num-tabular">
                          Total: {formatPEN(selectedOrder.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= SLIDE-OVER DRAWER: CREATE / EDIT PRODUCT ================= */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#1A120B]/60 backdrop-blur-xs"
            onClick={() => setIsDrawerOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-xl bg-white h-full flex flex-col border-l border-[#E7E1D8]">
            <div className="px-6 py-4 bg-[#1A120B] text-white flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-white">
                  {editingProductId ? 'Editar Ficha de Café' : 'Subir Nuevo Café a la Tienda'}
                </h2>
                <p className="text-[11px] text-stone-300">
                  Completa lo esencial y publica al instante.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 rounded text-stone-300 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
              {/* Live Mini Preview */}
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] flex items-center gap-3.5">
                <img
                  src={formState.image || '/images/coffee/prod-bourbon.png'}
                  alt="Vista previa"
                  className="w-16 h-16 rounded-lg object-cover border border-[#E7E1D8] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-extrabold uppercase text-[#B45309] block">
                    Vista Previa en Tienda · {formState.scaScore} pts SCA
                  </span>
                  <span className="text-sm font-extrabold text-[#1A120B] block truncate">
                    {formState.name || 'Nombre de tu nuevo café'}
                  </span>
                  <span className="text-xs font-extrabold text-[#1F4E3D] num-tabular">
                    {formatPEN(Number(formState.price250g) || 0)} · {formState.stockCount} bolsas en stock
                  </span>
                </div>
              </div>

              {/* Section 1: Essentials */}
              <div className="space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A120B] block">
                  1. Datos Esenciales
                </span>

                <div>
                  <label className="block text-[11px] font-bold text-[#5C4F46] mb-1">
                    Nombre del Café o Pack *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Ej. Pink Bourbon Huánuco · Micro-lote 88.5 SCA"
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg font-bold text-sm"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#5C4F46] mb-1">
                      Precio 250g (S/) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formState.price250g}
                      onChange={(e) =>
                        setFormState({ ...formState, price250g: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg font-extrabold text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#5C4F46] mb-1">
                      Stock (bolsas) *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formState.stockCount}
                      onChange={(e) =>
                        setFormState({ ...formState, stockCount: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg font-extrabold text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#5C4F46] mb-1">
                      Categoría
                    </label>
                    <select
                      value={formState.category}
                      onChange={(e) =>
                        setFormState({ ...formState, category: e.target.value as CoffeeCategory })
                      }
                      className="w-full px-2.5 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-lg font-bold"
                    >
                      {COFFEE_CATEGORIES.filter((c) => c.id !== 'todos').map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Image Picker */}
                <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-[#1A120B]">
                      Fotografía del Producto
                    </span>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#E7E1D8] hover:border-[#1A120B] text-xs font-extrabold cursor-pointer">
                      <Upload size={13} />
                      <span>Subir desde PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                    {DEMO_IMAGE_PRESETS.map((img) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setFormState({ ...formState, image: img.url })}
                        title={img.label}
                        className={`aspect-square rounded overflow-hidden border-2 cursor-pointer ${
                          formState.image === img.url ? 'border-[#B45309]' : 'border-transparent'
                        }`}
                      >
                        <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 2: Collapsible Technical & Promo Fields */}
              <div className="border border-[#E7E1D8] rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAdvancedFields(!showAdvancedFields)}
                  className="w-full px-4 py-3 bg-[#FAF8F5] flex items-center justify-between text-xs font-extrabold text-[#1A120B] cursor-pointer"
                >
                  <span>2. Ficha Técnica, Origen y Promoción (Opcional)</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${showAdvancedFields ? 'rotate-180' : ''}`}
                  />
                </button>

                {showAdvancedFields && (
                  <div className="p-4 space-y-3 bg-white">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                          Región de Origen
                        </label>
                        <input
                          type="text"
                          value={formState.originRegion}
                          onChange={(e) =>
                            setFormState({ ...formState, originRegion: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                          Variedad
                        </label>
                        <input
                          type="text"
                          value={formState.variety}
                          onChange={(e) => setFormState({ ...formState, variety: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                          Tueste
                        </label>
                        <select
                          value={formState.roast}
                          onChange={(e) =>
                            setFormState({ ...formState, roast: e.target.value as RoastLevel })
                          }
                          className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
                        >
                          <option value="Claro">Claro</option>
                          <option value="Medio">Medio</option>
                          <option value="Medio-Oscuro">Medio-Oscuro</option>
                          <option value="Oscuro">Oscuro</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                          Puntaje SCA
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          value={formState.scaScore}
                          onChange={(e) =>
                            setFormState({ ...formState, scaScore: Number(e.target.value) })
                          }
                          className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-extrabold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                          Precio Anterior (Promo)
                        </label>
                        <input
                          type="number"
                          value={formState.oldPrice250g}
                          onChange={(e) =>
                            setFormState({ ...formState, oldPrice250g: e.target.value })
                          }
                          placeholder="Ej. 62"
                          className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                          Etiqueta Promo
                        </label>
                        <input
                          type="text"
                          value={formState.promoLabel}
                          onChange={(e) =>
                            setFormState({ ...formState, promoLabel: e.target.value })
                          }
                          placeholder="Ej. PROMO -15%"
                          className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                        Notas de Cata (separadas por coma)
                      </label>
                      <input
                        type="text"
                        value={formState.tastingNotesText}
                        onChange={(e) =>
                          setFormState({ ...formState, tastingNotesText: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                      />
                    </div>

                    <div className="flex flex-wrap gap-5 font-bold pt-1">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formState.isOrganic}
                          onChange={(e) =>
                            setFormState({ ...formState, isOrganic: e.target.checked })
                          }
                          className="accent-[#1F4E3D] w-4 h-4"
                        />
                        <span>Orgánico Certificado</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formState.isPack}
                          onChange={(e) => setFormState({ ...formState, isPack: e.target.checked })}
                          className="accent-[#B45309] w-4 h-4"
                        />
                        <span>Es Pack Cerrado</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="px-4 py-3 rounded-lg bg-stone-100 hover:bg-stone-200 text-[#29211B] font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#1A120B] hover:bg-[#B45309] text-white font-extrabold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>{editingProductId ? 'Guardar Cambios' : 'Publicar en Tienda'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {/* ================= MODAL: REGISTRAR PEDIDO MANUAL ================= */}
      {isManualOrderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#1A120B]/70 backdrop-blur-xs"
            onClick={() => setIsManualOrderOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-xl border border-[#E7E1D8] overflow-hidden">
            <div className="px-6 py-4 bg-[#1A120B] text-white flex items-center justify-between">
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                  Registrar Pedido Manual (WhatsApp / Teléfono)
                </h2>
                <p className="text-[11px] text-stone-300">
                  Descuenta stock automáticamente y crea guía de seguimiento.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsManualOrderOpen(false)}
                className="p-1 text-stone-300 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="p-6 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={manualCustomer}
                  onChange={(e) => setManualCustomer(e.target.value)}
                  placeholder="Nombre del cliente *"
                  className="px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                />
                <input
                  type="tel"
                  required
                  value={manualPhone}
                  onChange={(e) => setManualPhone(e.target.value)}
                  placeholder="WhatsApp / Celular *"
                  className="px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                />
                <select
                  value={manualDistrict}
                  onChange={(e) => setManualDistrict(e.target.value)}
                  className="px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
                >
                  <option value="Miraflores">Miraflores</option>
                  <option value="San Isidro">San Isidro</option>
                  <option value="Barranco">Barranco</option>
                  <option value="Santiago de Surco">Santiago de Surco</option>
                  <option value="Provincia (Shalom / Olva)">Provincia (Shalom / Olva)</option>
                </select>
                <select
                  value={manualPayment}
                  onChange={(e) =>
                    setManualPayment(e.target.value as DemoOrder['paymentMethod'])
                  }
                  className="px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
                >
                  <option value="Yape / Plin">Yape / Plin</option>
                  <option value="Tarjeta Crédito/Débito">Tarjeta Crédito/Débito</option>
                  <option value="Transferencia BCP/BBVA">Transferencia BCP/BBVA</option>
                </select>
              </div>

              <input
                type="text"
                required
                value={manualAddress}
                onChange={(e) => setManualAddress(e.target.value)}
                placeholder="Dirección de entrega *"
                className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
              />

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <select
                  value={manualProductId}
                  onChange={(e) => setManualProductId(e.target.value)}
                  className="sm:col-span-6 px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatPEN(p.price250g)})
                    </option>
                  ))}
                </select>
                <select
                  value={manualWeight}
                  onChange={(e) => setManualWeight(e.target.value as WeightOption)}
                  className="sm:col-span-3 px-2.5 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
                >
                  <option value="250g">250g</option>
                  <option value="500g">500g</option>
                  <option value="1kg">1kg</option>
                </select>
                <input
                  type="number"
                  min={1}
                  value={manualQty}
                  onChange={(e) => setManualQty(Math.max(1, Number(e.target.value)))}
                  className="sm:col-span-3 px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-extrabold text-center"
                />
              </div>

              <select
                value={manualGrind}
                onChange={(e) => setManualGrind(e.target.value as GrindOption)}
                className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
              >
                {GRIND_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    Molienda: {g}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={manualNotes}
                onChange={(e) => setManualNotes(e.target.value)}
                placeholder="Nota opcional (ej. Dejar en recepción)"
                className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#1A120B] hover:bg-[#B45309] text-white font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
              >
                Registrar Pedido en Seguimiento
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
