import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useAnimationFrame,
} from 'framer-motion';
import {
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Award,
  Mountain,
  Flame,
} from 'lucide-react';
import {
  WeightOption,
  getPriceForWeight,
  getOldPriceForWeight,
} from '../data/coffeeData';
import { useShop } from '../context/ShopContext';

interface RotoscopiaSlide {
  productId: string;
  ringName: string;
  titleLine1: string;
  titleLine2: string;
  shortLabel: string;
  bgGradient: string;
  bgImage: string;
  bgPosition: string;
  rimGlow: string;
  accentHex: string;
  heroImage: string;
}

const ROTOSCOPIA_SLIDES: RotoscopiaSlide[] = [
  {
    productId: 'geisha-cajamarca-89',
    ringName: 'GEISHA  ·  ',
    titleLine1: 'Geisha',
    titleLine2: 'San Ignacio',
    shortLabel: 'Geisha',
    bgGradient: 'linear-gradient(135deg, #110C09 0%, #24170E 55%, #120D0A 100%)',
    bgImage: '/images/coffee/hero-bg-andes-clean.png',
    bgPosition: 'center center',
    rimGlow: 'rgba(245, 158, 11, 0.36)',
    accentHex: '#F59E0B',
    heroImage: '/images/coffee/hero-bag-geisha.png?v=2',
  },
  {
    productId: 'bourbon-rojo-villa-rica',
    ringName: 'BOURBON  ·  ',
    titleLine1: 'Bourbon Rojo',
    titleLine2: 'Villa Rica',
    shortLabel: 'Bourbon Rojo',
    bgGradient: 'linear-gradient(135deg, #1B0E0A 0%, #341810 55%, #160B08 100%)',
    bgImage: '/images/coffee/hero-pour-over.png',
    bgPosition: 'center 35%',
    rimGlow: 'rgba(251, 146, 60, 0.36)',
    accentHex: '#FB923C',
    heroImage: '/images/coffee/hero-bag-bourbon.png?v=2',
  },
  {
    productId: 'caturra-organico-chanchamayo',
    ringName: 'CATURRA  ·  ',
    titleLine1: 'Caturra',
    titleLine2: 'Orgánico',
    shortLabel: 'Caturra Orgánico',
    bgGradient: 'linear-gradient(135deg, #091711 0%, #123124 55%, #0A1812 100%)',
    bgImage: '/images/coffee/hero-bg-caturra-field.png',
    bgPosition: 'center center',
    rimGlow: 'rgba(52, 211, 153, 0.32)',
    accentHex: '#34D399',
    heroImage: '/images/coffee/hero-bag-caturra.png?v=2',
  },
  {
    productId: 'espresso-intenso-exportacion',
    ringName: 'ESPRESSO  ·  ',
    titleLine1: 'Espresso',
    titleLine2: 'Barista',
    shortLabel: 'Espresso Barista',
    bgGradient: 'linear-gradient(135deg, #0C0D10 0%, #1F1813 55%, #0B0C0E 100%)',
    bgImage: '/images/coffee/hero-roastery.png',
    bgPosition: 'center 40%',
    rimGlow: 'rgba(217, 119, 6, 0.36)',
    accentHex: '#F59E0B',
    heroImage: '/images/coffee/hero-bag-espresso.png?v=2',
  },
];

const SLIDE_DURATION_MS = 6500;

export const HeroStage: React.FC = () => {
  const { products, addToCart, formatPEN } = useShop();
  const stageRef = useRef<HTMLElement | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('250g');
  const isPaused = isHoverPaused || isUserPaused;

  // Mouse-driven 3D Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const bagRotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const bagRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const bagTranslateX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHoverPaused(false);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % ROTOSCOPIA_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (nextIdx: number) => {
    const normalized = (nextIdx + ROTOSCOPIA_SLIDES.length) % ROTOSCOPIA_SLIDES.length;
    if (normalized === activeIdx) return;
    setDirection(normalized > activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  };

  const slide = ROTOSCOPIA_SLIDES[activeIdx];
  const product = products.find((p) => p.id === slide.productId) || products[0];
  const displayPrice = product ? getPriceForWeight(product, selectedWeight) : 49;
  const displayOldPrice = product ? getOldPriceForWeight(product, selectedWeight) : undefined;

  // Split-Layer 3D Cylindrical Character Orbit (True z-0 behind bag / z-20 in front of bag)
  const backCharRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const frontCharRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const orbitStartRef = useRef<number | null>(null);

  const orbitChars = useMemo(() => {
    return slide.ringName.repeat(3).split('');
  }, [slide.ringName]);

  useEffect(() => {
    orbitStartRef.current = null;
  }, [slide.productId]);

  useAnimationFrame((time) => {
    if (orbitStartRef.current === null) {
      orbitStartRef.current = time;
    }
    const elapsed = (time - orbitStartRef.current) / 1000;
    const total = orbitChars.length;
    const isSmall = typeof window !== 'undefined' && window.innerWidth < 640;
    const rx = isSmall ? 148 : 220;
    const tiltY = isSmall ? 28 : 44;
    const depthY = isSmall ? 26 : 36;

    for (let i = 0; i < total; i++) {
      const backEl = backCharRefs.current[i];
      const frontEl = frontCharRefs.current[i];
      if (!backEl || !frontEl) continue;

      const delay = i * 0.014;
      const rawP = Math.max(0, Math.min(1, (elapsed - delay) / 0.95));
      const p = 1 - Math.pow(1 - rawP, 3);
      const dropY = (1 - p) * -165;

      const baseAngle = (i / total) * Math.PI * 2;
      const angle = baseAngle + elapsed * 0.38;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);

      const x = sinA * rx;
      const y = -sinA * tiltY + cosA * depthY + dropY;
      const rawDeg = sinA * 34;
      const isFront = cosA >= 0;

      if (isFront) {
        const scale = 0.95 + 0.16 * cosA;
        const opacity = p * (0.7 + 0.3 * cosA);
        frontEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotateY(${rawDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        frontEl.style.opacity = opacity.toFixed(3);
        backEl.style.opacity = '0';
      } else {
        const scale = 0.76 + 0.12 * (cosA + 1);
        const opacity = p * (0.22 + 0.2 * (cosA + 1));
        backEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotateY(${(-rawDeg).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        backEl.style.opacity = opacity.toFixed(3);
        frontEl.style.opacity = '0';
      }
    }
  });

  return (
    <section
      ref={stageRef}
      id="inicio"
      aria-label="Escaparate Principal Origen Alto"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={handleMouseLeave}
      style={{ background: slide.bgGradient }}
      className="relative pt-26 pb-8 lg:pt-28 lg:pb-10 min-h-[680px] lg:min-h-[730px] overflow-hidden text-white flex flex-col justify-between text-left"
    >
      {/* FULL-WIDTH SUNLIT FIELD BACKDROP (High natural clarity on right, clean scrim on left) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={`${slide.productId}-${slide.bgPosition}`}
            src={slide.bgImage}
            alt=""
            style={{ objectPosition: slide.bgPosition }}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.9, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="w-full h-full object-cover blur-[0.5px]"
          />
        </AnimatePresence>

        {/* Smart Asymmetric Scrim: Protects left copy while keeping field bright on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120B07]/88 via-[#120B07]/48 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent" />
      </div>

      {/* MAIN STAGE CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* LEFT COLUMN: SYNCHRONIZED EDITORIAL CONVERSION */}
          <div className="lg:col-span-6 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.productId}
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-6 h-0.5 block"
                    style={{ backgroundColor: slide.accentHex }}
                  />
                  <span
                    className="text-[11px] font-extrabold uppercase tracking-[0.16em]"
                    style={{ color: slide.accentHex }}
                  >
                    {product?.originRegion} · {product?.exportGrade}
                  </span>
                </div>

                {/* Clean Solid Headline (Zero gradient / zero extra effects) */}
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.04] tracking-tight text-white">
                  <span style={{ color: '#FFFFFF' }} className="block !text-white">
                    {slide.titleLine1}
                  </span>
                  <span style={{ color: slide.accentHex }} className="block">
                    {slide.titleLine2}
                  </span>
                </h1>

                <p className="text-sm sm:text-[15px] text-stone-200 leading-relaxed max-w-xl font-medium">
                  {product?.description}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-stone-100">
                  <span className="px-3 py-1.5 rounded-md bg-black/55 backdrop-blur-xs border border-white/15 flex items-center gap-1.5">
                    <Mountain size={13} style={{ color: slide.accentHex }} />
                    {product?.altitude}
                  </span>
                  <span className="px-3 py-1.5 rounded-md bg-black/55 backdrop-blur-xs border border-white/15 flex items-center gap-1.5">
                    <Flame size={13} style={{ color: slide.accentHex }} />
                    Tueste {product?.roast} · {product?.process}
                  </span>
                  <span className="px-3 py-1.5 rounded-md bg-black/55 backdrop-blur-xs border border-white/15 flex items-center gap-1.5">
                    <Award size={13} style={{ color: slide.accentHex }} />
                    {product?.scaScore} pts SCA
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Weight & Live Price Controls */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex bg-black/55 backdrop-blur-xs p-1 rounded-lg border border-white/15">
                  {(['250g', '500g', '1kg'] as WeightOption[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setSelectedWeight(w)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                        selectedWeight === w
                          ? 'bg-white text-[#1A120B]'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white num-tabular drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                    {formatPEN(displayPrice)}
                  </span>
                  {displayOldPrice && (
                    <span className="text-sm text-stone-300 line-through font-bold num-tabular">
                      {formatPEN(displayOldPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => product && addToCart(product, selectedWeight, 'Grano Entero', 1)}
                  style={{ backgroundColor: slide.accentHex }}
                  className="px-6 py-3.5 rounded-lg text-[#1A120B] hover:brightness-110 font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                >
                  <ShoppingBag size={15} />
                  <span>Añadir al Carrito</span>
                </button>

                <Link
                  to={product ? `/producto/${product.slug}` : '/tienda'}
                  className="px-5 py-3.5 rounded-lg bg-black/55 hover:bg-black/75 backdrop-blur-xs text-white border border-white/25 font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
                >
                  <span>Ver Ficha Técnica</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: VOLUMETRIC RIM-LIGHT + 3D BAG PROTAGONISM + EMBOSSED ORBIT */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[410px] sm:min-h-[490px]">
            {/* Volumetric Rim-Light Halo Behind Bag */}
            <div
              aria-hidden="true"
              style={{ backgroundColor: slide.rimGlow }}
              className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full blur-3xl z-0 transition-colors duration-700"
            />

            {/* LAYER A (z-0): LETTERS PASSING STRICTLY BEHIND THE COFFEE BAG */}
            <div
              aria-hidden="true"
              style={{ perspective: 950 }}
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none"
            >
              {orbitChars.map((ch, idx) => (
                <span
                  key={`back-${slide.productId}-${idx}`}
                  ref={(el) => {
                    backCharRefs.current[idx] = el;
                  }}
                  style={{
                    color: ch === '·' ? slide.accentHex : '#FFF8EE',
                    textShadow: '0 2px 8px rgba(0,0,0,0.75)',
                    opacity: 0,
                    willChange: 'transform, opacity',
                  }}
                  className="absolute text-base sm:text-xl font-extrabold tracking-tight leading-none"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </div>

            {/* LAYER B (z-10): ENLARGED TRANSPARENT 3D COFFEE BAG (HERO PROTAGONIST) */}
            <div style={{ perspective: 1200 }} className="relative z-10 flex items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={slide.productId}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction * 140,
                    rotateY: direction * 26,
                    rotateZ: direction * 5,
                    scale: 0.85,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotateY: 0,
                    rotateZ: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: -direction * 140,
                    rotateY: -direction * 26,
                    rotateZ: -direction * 5,
                    scale: 0.85,
                  }}
                  transition={{ type: 'spring', stiffness: 170, damping: 21 }}
                  style={{
                    rotateX: bagRotateX,
                    rotateY: bagRotateY,
                    x: bagTranslateX,
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative flex flex-col items-center"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] flex items-center justify-center"
                  >
                    <img
                      src={slide.heroImage}
                      alt={product?.name || slide.shortLabel}
                      className="w-full h-full object-contain drop-shadow-[0_30px_42px_rgba(0,0,0,0.85)] select-none pointer-events-none"
                    />
                  </motion.div>

                  <motion.div
                    animate={{ scale: [1, 0.88, 1], opacity: [0.65, 0.38, 0.65] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                    className="w-48 sm:w-64 h-6 rounded-full bg-black/80 blur-md -mt-4"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* LAYER C (z-20): EMBOSSED COFFEE-GOLD SHADOW LETTERS PASSING IN FRONT OF BAG */}
            <div
              aria-hidden="true"
              style={{ perspective: 950 }}
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center select-none"
            >
              {orbitChars.map((ch, idx) => (
                <span
                  key={`front-${slide.productId}-${idx}`}
                  ref={(el) => {
                    frontCharRefs.current[idx] = el;
                  }}
                  style={{
                    color: ch === '·' ? slide.accentHex : '#FFFBF5',
                    textShadow: `0 1px 0 #78350F, 0 2px 0 #5C280B, 0 3px 0 #451A03, 0 4px 0 #260E02, 0 12px 24px rgba(0,0,0,0.92), 0 0 26px ${slide.rimGlow}`,
                    opacity: 0,
                    willChange: 'transform, opacity',
                  }}
                  className="absolute text-2xl sm:text-[34px] font-extrabold tracking-tight leading-none"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM PRODUCT DOCK */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-2">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-stone-300 num-tabular">
            0{activeIdx + 1} / 0{ROTOSCOPIA_SLIDES.length} · Colección de Exportación
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsUserPaused((p) => !p)}
              className="p-1.5 rounded-md bg-black/50 hover:bg-black/75 text-white border border-white/20 cursor-pointer transition-colors"
              aria-label={isUserPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
            >
              {isUserPaused ? <Play size={13} /> : <Pause size={13} />}
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx - 1)}
              className="p-1.5 rounded-md bg-black/50 hover:bg-black/75 text-white border border-white/20 cursor-pointer transition-colors"
              aria-label="Producto anterior"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx + 1)}
              className="p-1.5 rounded-md bg-black/50 hover:bg-black/75 text-white border border-white/20 cursor-pointer transition-colors"
              aria-label="Siguiente producto"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {ROTOSCOPIA_SLIDES.map((s, idx) => {
            const p = products.find((item) => item.id === s.productId) || products[0];
            const isActive = idx === activeIdx;
            return (
              <button
                key={s.productId}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`relative overflow-hidden p-3 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-3 backdrop-blur-xs ${
                  isActive
                    ? 'bg-black/65 border-white/45'
                    : 'bg-black/35 hover:bg-black/55 border-white/15'
                }`}
              >
                <img
                  src={s.heroImage}
                  alt={s.shortLabel}
                  className="w-11 h-11 rounded-md object-contain shrink-0 bg-black/30 p-0.5"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-extrabold text-white block truncate">
                    {s.shortLabel}
                  </span>
                  <span className="text-[11px] font-bold text-stone-300 block num-tabular">
                    {p ? formatPEN(p.price250g) : ''} · {p?.scaScore} SCA
                  </span>
                </div>

                {isActive && (
                  <motion.div
                    key={`prog-${activeIdx}-${isPaused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 0.35 : 1 }}
                    transition={{
                      duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                      ease: 'linear',
                    }}
                    style={{
                      transformOrigin: 'left center',
                      backgroundColor: s.accentHex,
                    }}
                    className="absolute bottom-0 inset-x-0 h-0.5"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
