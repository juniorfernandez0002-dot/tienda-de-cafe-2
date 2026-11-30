import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ShoppingBag,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Truck,
  ArrowRight,
  Award,
  Flame,
  Leaf,
  Package,
  LayoutDashboard,
  Copy,
  Check,
  Tag,
} from 'lucide-react';
import { BrandLogoOrigen } from './BrandLogoOrigen';
import { COFFEE_CATEGORIES, STORE_INFO } from '../data/coffeeData';
import { useShop } from '../context/ShopContext';

export const Navbar: React.FC = () => {
  const { cartCount, setCartOpen, subtotal, formatPEN, applyCoupon } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'tienda' | 'origenes' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Top Announcement Banner Carousel & Interactive Coupon State
  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);
  const [couponCopied, setCouponCopied] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bannerPaused) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % 3);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [bannerPaused]);

  const handleCopyCoupon = () => {
    applyCoupon('CAFE10');
    try {
      navigator.clipboard?.writeText('CAFE10');
    } catch {
      // ignore clipboard permission errors
    }
    setCouponCopied(true);
    window.setTimeout(() => setCouponCopied(false), 2200);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/tienda?q=${encodeURIComponent(q)}` : '/tienda');
    setSearchOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/98 backdrop-blur-md border-b border-[#E7E1D8]'
          : 'bg-white/95 backdrop-blur-sm border-b border-[#E7E1D8]'
      }`}
    >
      {/* Top Animated Roastery Promo Banner */}
      <div
        onMouseEnter={() => setBannerPaused(true)}
        onMouseLeave={() => setBannerPaused(false)}
        className="relative overflow-hidden bg-gradient-to-r from-[#140D08] via-[#26160C] to-[#140D08] border-b border-[#B45309]/35 text-white text-[11px] font-semibold"
      >
        {/* Subtle Copper Light-Sheen Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2.5 }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F59E0B]/12 to-transparent -skew-x-12"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-3">
          {/* Left/Center Animated Carousel */}
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="hidden sm:flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setBannerIdx((prev) => (prev + 2) % 3)}
                className="p-0.5 rounded text-stone-400 hover:text-[#F59E0B] cursor-pointer transition-colors"
                aria-label="Anuncio anterior"
              >
                <ChevronLeft size={13} />
              </button>
              <button
                type="button"
                onClick={() => setBannerIdx((prev) => (prev + 1) % 3)}
                className="p-0.5 rounded text-stone-400 hover:text-[#F59E0B] cursor-pointer transition-colors"
                aria-label="Siguiente anuncio"
              >
                <ChevronRight size={13} />
              </button>
            </div>

            <div className="min-w-0 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                {bannerIdx === 0 && (
                  <motion.div
                    key="banner-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex items-center gap-2 truncate"
                  >
                    {/* Animated Traveling Delivery Truck on Mini Road */}
                    <div
                      aria-hidden="true"
                      className="relative w-11 h-5 overflow-hidden shrink-0 flex items-center"
                    >
                      <motion.div
                        animate={{ x: [-14, 44] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                        className="relative flex items-center"
                      >
                        <span className="w-2 h-[1.5px] bg-[#F59E0B]/60 rounded-full mr-0.5 -mt-0.5" />
                        <motion.span
                          animate={{ y: [0, -1, 0] }}
                          transition={{ duration: 0.35, repeat: Infinity, ease: 'easeInOut' }}
                          className="inline-flex text-[#F59E0B]"
                        >
                          <Truck size={14} />
                        </motion.span>
                      </motion.div>
                      <motion.div
                        animate={{ x: [0, -10] }}
                        transition={{ duration: 0.55, repeat: Infinity, ease: 'linear' }}
                        className="absolute bottom-0 left-0 w-20 h-[1.5px] border-b border-dashed border-[#F59E0B]/45"
                      />
                    </div>
                    <span className="truncate">
                      Envío gratis en Lima desde{' '}
                      <strong className="text-white font-extrabold">
                        S/ {STORE_INFO.freeShippingThreshold}
                      </strong>{' '}
                      <span className="hidden sm:inline text-stone-300">· -10% en tu primera compra con</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCoupon}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#B45309]/30 hover:bg-[#B45309] border border-[#F59E0B]/50 text-[#FDE68A] hover:text-white text-[10px] font-extrabold tracking-wider transition-colors cursor-pointer shrink-0"
                      title="Clic para copiar y activar el cupón CAFE10"
                    >
                      {couponCopied ? <Check size={10} /> : <Copy size={10} />}
                      <span>{couponCopied ? '¡Copiado!' : 'CAFE10'}</span>
                    </button>
                  </motion.div>
                )}

                {bannerIdx === 1 && (
                  <motion.div
                    key="banner-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex items-center gap-2 truncate"
                  >
                    {/* Live Artisan Roaster Flame + Steam */}
                    <span className="relative inline-flex items-center justify-center w-5 h-5 shrink-0">
                      <motion.span
                        animate={{ y: [1, -4], opacity: [0, 0.85, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute -top-0.5 w-1 h-1 rounded-full bg-amber-200/80"
                      />
                      <motion.span
                        animate={{ scaleY: [1, 1.14, 0.96, 1.08, 1], rotate: [-3, 3, -2, 2, -3] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex text-[#F59E0B]"
                      >
                        <Flame size={14} />
                      </motion.span>
                    </span>
                    <span className="truncate">
                      <strong className="text-[#F59E0B] font-extrabold">Tueste fresco semanal</strong>{' '}
                      en Miraflores · Granos de exportación 85–90 pts SCA · Despacho express en 24h
                    </span>
                  </motion.div>
                )}

                {bannerIdx === 2 && (
                  <motion.div
                    key="banner-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex items-center gap-2 truncate"
                  >
                    {/* Swinging Coffee Bag Promo Tag */}
                    <motion.span
                      animate={{ rotate: [-9, 9, -9] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ transformOrigin: 'top left' }}
                      className="inline-flex text-[#F59E0B] shrink-0"
                    >
                      <Tag size={14} />
                    </motion.span>
                    <span className="truncate">
                      Pack Explorador 3 Orígenes (750g) ·{' '}
                      <strong className="text-[#F59E0B] font-extrabold">Ahorra S/ 34 (-22% OFF)</strong>
                    </span>
                    <Link
                      to="/promos"
                      className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 hover:text-white underline shrink-0"
                    >
                      <span>Ver Promo</span>
                      <ArrowRight size={10} />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-3 text-stone-300 shrink-0 text-[10px] uppercase tracking-wider font-bold">
            <span>Envíos a todo el Perú</span>
            <span>·</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-[#B45309] text-amber-300 hover:text-white transition-colors"
            >
              <LayoutDashboard size={11} />
              <span>Panel Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group focus:outline-none">
          <BrandLogoOrigen
            className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105"
            size={36}
          />
          <div className="leading-tight text-left shrink-0">
            <span className="font-extrabold text-base sm:text-[17px] tracking-tight text-[#1A120B] block">
              ORIGEN ALTO
            </span>
            <span className="text-[10px] text-[#B45309] block font-bold uppercase tracking-wider">
              Tostaduría & Café de Exportación
            </span>
          </div>
        </Link>

        {/* Desktop WooCommerce Navigation */}
        <nav className="hidden lg:flex items-center gap-1 text-[13px] font-bold text-[#29211B]">
          {/* Dropdown: Tienda (Categorías & Tipos) */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('tienda')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              to="/tienda"
              className={`px-3 py-2 rounded-md flex items-center gap-1 transition-colors ${
                location.pathname.startsWith('/tienda') || location.pathname.startsWith('/producto')
                  ? 'text-[#B45309] bg-[#FAF8F5]'
                  : 'hover:text-[#B45309] hover:bg-[#FAF8F5]'
              }`}
            >
              <span>Tienda de Café</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${activeDropdown === 'tienda' ? 'rotate-180' : ''}`}
              />
            </Link>

            {activeDropdown === 'tienda' && (
              <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                <div className="bg-white border border-[#E7E1D8] rounded-lg p-5 grid grid-cols-12 gap-5 text-left">
                  <div className="col-span-7 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 block px-2 pb-1">
                      Categorías & Calidades
                    </span>
                    {COFFEE_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={cat.id === 'todos' ? '/tienda' : `/tienda?categoria=${cat.id}`}
                        className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-[#FAF8F5] transition-colors group"
                      >
                        <span className="text-xs font-extrabold text-[#1A120B] group-hover:text-[#B45309]">
                          {cat.label}
                        </span>
                        <span className="text-[10px] font-semibold text-stone-500">
                          {cat.countNote}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="col-span-5 bg-[#FAF8F5] rounded-md p-3.5 border border-[#E7E1D8] flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1F4E3D] block mb-1">
                        Por Variedad de Grano
                      </span>
                      <ul className="space-y-1.5 text-xs font-bold text-[#29211B]">
                        <li>
                          <Link to="/tienda?q=Geisha" className="hover:text-[#B45309] flex items-center gap-1.5">
                            <Award size={12} className="text-[#B45309]" />
                            Geisha 89+ pts SCA
                          </Link>
                        </li>
                        <li>
                          <Link to="/tienda?q=Bourbon" className="hover:text-[#B45309] flex items-center gap-1.5">
                            <Flame size={12} className="text-[#B45309]" />
                            Bourbon Rojo Honey
                          </Link>
                        </li>
                        <li>
                          <Link to="/tienda?q=Caturra" className="hover:text-[#B45309] flex items-center gap-1.5">
                            <Leaf size={12} className="text-[#1F4E3D]" />
                            Caturra Orgánico
                          </Link>
                        </li>
                        <li>
                          <Link to="/tienda?categoria=packs" className="hover:text-[#B45309] flex items-center gap-1.5">
                            <Package size={12} className="text-[#B45309]" />
                            Packs Degustación
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <Link
                      to="/tienda"
                      className="text-[11px] font-extrabold text-[#1A120B] hover:text-[#B45309] flex items-center gap-1 pt-2 border-t border-[#E7E1D8]"
                    >
                      <span>Ver catálogo completo</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Dropdown: Orígenes & Calidades */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('origenes')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              to="/origenes"
              className={`px-3 py-2 rounded-md flex items-center gap-1 transition-colors ${
                location.pathname === '/origenes'
                  ? 'text-[#B45309] bg-[#FAF8F5]'
                  : 'hover:text-[#B45309] hover:bg-[#FAF8F5]'
              }`}
            >
              <span>Orígenes & Calidades</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${activeDropdown === 'origenes' ? 'rotate-180' : ''}`}
              />
            </Link>

            {activeDropdown === 'origenes' && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white border border-[#E7E1D8] rounded-lg p-3 space-y-1 text-left">
                  <Link
                    to="/origenes#cajamarca"
                    className="block px-3 py-2 rounded-md hover:bg-[#FAF8F5]"
                  >
                    <span className="text-xs font-extrabold text-[#1A120B] block">San Ignacio, Cajamarca</span>
                    <span className="text-[10px] text-stone-500">1,980 msnm · Micro-lotes Geisha</span>
                  </Link>
                  <Link
                    to="/origenes#villa-rica"
                    className="block px-3 py-2 rounded-md hover:bg-[#FAF8F5]"
                  >
                    <span className="text-xs font-extrabold text-[#1A120B] block">Villa Rica, Oxapampa</span>
                    <span className="text-[10px] text-stone-500">1,720 msnm · Bourbon Honey</span>
                  </Link>
                  <Link
                    to="/origenes#cusco"
                    className="block px-3 py-2 rounded-md hover:bg-[#FAF8F5]"
                  >
                    <span className="text-xs font-extrabold text-[#1A120B] block">Quillabamba, Cusco</span>
                    <span className="text-[10px] text-stone-500">1,890 msnm · Typica Natural</span>
                  </Link>
                  <Link
                    to="/origenes#calidades"
                    className="block px-3 py-2 rounded-md bg-[#FAF8F5] text-xs font-extrabold text-[#1F4E3D] mt-1"
                  >
                    Escala SCA & Grado Exportación →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/promos"
            className={`px-3 py-2 rounded-md transition-colors ${
              location.pathname === '/promos'
                ? 'text-[#B45309] bg-[#FAF8F5]'
                : 'hover:text-[#B45309] hover:bg-[#FAF8F5]'
            }`}
          >
            Promos & Packs
          </Link>

          <Link
            to="/mayoristas"
            className={`px-3 py-2 rounded-md transition-colors ${
              location.pathname === '/mayoristas'
                ? 'text-[#B45309] bg-[#FAF8F5]'
                : 'hover:text-[#B45309] hover:bg-[#FAF8F5]'
            }`}
          >
            Mayoristas & Cafeterías
          </Link>
        </nav>

        {/* Right E-Commerce Controls (Search + Cart Drawer Button) */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Search Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-md text-[#29211B] hover:bg-[#FAF8F5] hover:text-[#B45309] transition-colors cursor-pointer"
              aria-label="Buscar café"
            >
              <Search size={18} />
            </button>

            {searchOpen && (
              <form
                onSubmit={handleSearchSubmit}
                className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white border border-[#E7E1D8] rounded-lg p-2 flex items-center gap-2 z-50"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ej. Geisha, Bourbon, Espresso..."
                  autoFocus
                  className="flex-1 text-xs font-semibold text-[#1A120B] bg-[#FAF8F5] px-3 py-2 rounded-md border border-[#E7E1D8] focus:outline-none focus:border-[#1A120B]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Buscar
                </button>
              </form>
            )}
          </div>

          {/* WooCommerce Cart Button */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="px-3.5 py-2 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-2"
            aria-label="Abrir carrito de compras"
          >
            <ShoppingBag size={15} />
            <span className="hidden sm:inline num-tabular">{formatPEN(subtotal)}</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 1.45 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className="min-w-5 h-5 px-1 rounded bg-[#D97706] text-white text-[10px] font-extrabold flex items-center justify-center num-tabular"
            >
              {cartCount}
            </motion.span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-[#29211B] hover:bg-[#FAF8F5] cursor-pointer"
            aria-label="Abrir Menú"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E7E1D8] px-5 py-5 space-y-4 text-left max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar variedad, origen o tueste..."
              className="flex-1 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md px-3 py-2"
            />
            <button
              type="submit"
              className="px-3.5 py-2 bg-[#1A120B] text-white text-xs font-bold rounded-md"
            >
              Ir
            </button>
          </form>

          <nav className="flex flex-col space-y-2.5 text-sm font-extrabold text-[#1A120B]">
            <Link to="/" className="py-1 border-b border-stone-100">Inicio</Link>
            <Link to="/tienda" className="py-1 border-b border-stone-100">Tienda de Café (Catálogo)</Link>
            <Link to="/tienda?categoria=microlotes" className="py-1 pl-3 text-xs font-bold text-stone-600">
              · Micro-lotes Geisha & Bourbon (88+ SCA)
            </Link>
            <Link to="/tienda?categoria=organico" className="py-1 pl-3 text-xs font-bold text-stone-600">
              · Orgánico Exportación
            </Link>
            <Link to="/tienda?categoria=espresso" className="py-1 pl-3 text-xs font-bold text-stone-600">
              · Blends Espresso
            </Link>
            <Link to="/origenes" className="py-1 border-b border-stone-100">Orígenes & Calidades</Link>
            <Link to="/promos" className="py-1 border-b border-stone-100 text-[#B45309]">Promos & Packs (-25%)</Link>
            <Link to="/mayoristas" className="py-1 border-b border-stone-100">Mayoristas & Cafeterías</Link>
            <Link to="/admin" className="py-1.5 px-3 rounded bg-[#1A120B] text-amber-300 flex items-center gap-2 text-xs">
              <LayoutDashboard size={14} />
              <span>Panel Admin (Demo)</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
