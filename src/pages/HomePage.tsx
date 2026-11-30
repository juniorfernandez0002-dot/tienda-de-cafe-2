import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Flame,
  Leaf,
  Package,
  Truck,
  ShieldCheck,
  Mountain,
  Star,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react';
import { HeroStage } from '../components/HeroStage';
import { ProductCard } from '../components/ProductCard';
import {
  COFFEE_CATEGORIES,
  CoffeeCategory,
  PERU_ORIGINS,
  CUSTOMER_REVIEWS,
} from '../data/coffeeData';
import { useShop } from '../context/ShopContext';

export const HomePage: React.FC = () => {
  const { products, addToCart, formatPEN } = useShop();
  const [activeCategory, setActiveCategory] = useState<CoffeeCategory | 'todos'>('todos');

  const filteredProducts =
    activeCategory === 'todos'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const explorerPack =
    products.find((p) => p.id === 'pack-explorador-3-origenes') ||
    products.find((p) => p.isPack) ||
    products[0];

  return (
    <div>
      <HeroStage />

      {/* 1. EXPORT GRADES & CATEGORIES STRIP */}
      <section className="bg-white py-12 border-b border-[#E7E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 text-left">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B45309] block">
                Calidades de Exportación · 100% Arábica Peruano
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] mt-1">
                Explora por Tipo, Variedad y Grado SCA
              </h2>
            </div>
            <Link
              to="/origenes"
              className="text-xs font-extrabold text-[#1A120B] hover:text-[#B45309] inline-flex items-center gap-1"
            >
              <span>Ver guía de calidades SCA</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left"
          >
            <Link
              to="/tienda?categoria=microlotes"
              className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] hover:border-[#B45309] transition-colors group"
            >
              <Award size={20} className="text-[#B45309] mb-3" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 block">
                88 – 90+ Puntos SCA
              </span>
              <h3 className="text-base font-extrabold text-[#1A120B] group-hover:text-[#B45309] mt-0.5">
                Micro-lotes Geisha & Bourbon
              </h3>
              <p className="text-xs text-[#5C4F46] mt-1.5 leading-relaxed">
                Cosechas numeradas de Cajamarca y Villa Rica con notas florales y frutales de competencia.
              </p>
            </Link>

            <Link
              to="/tienda?categoria=organico"
              className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] hover:border-[#1F4E3D] transition-colors group"
            >
              <Leaf size={20} className="text-[#1F4E3D] mb-3" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 block">
                Certificación USDA & UE
              </span>
              <h3 className="text-base font-extrabold text-[#1A120B] group-hover:text-[#1F4E3D] mt-0.5">
                Orgánico Grado Exportación
              </h3>
              <p className="text-xs text-[#5C4F46] mt-1.5 leading-relaxed">
                Cultivado bajo sombra en bosques nubosos de Chanchamayo y Amazonas sin agroquímicos.
              </p>
            </Link>

            <Link
              to="/tienda?categoria=espresso"
              className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] hover:border-[#B45309] transition-colors group"
            >
              <Flame size={20} className="text-[#B45309] mb-3" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 block">
                Tueste Medio-Oscuro
              </span>
              <h3 className="text-base font-extrabold text-[#1A120B] group-hover:text-[#B45309] mt-0.5">
                Blends Espresso & Moka
              </h3>
              <p className="text-xs text-[#5C4F46] mt-1.5 leading-relaxed">
                Cuerpo denso, chocolate bitter 80% y crema atigrada ideal para espresso, latte y cappuccino.
              </p>
            </Link>

            <Link
              to="/promos"
              className="p-5 rounded-lg bg-[#1A120B] text-white border border-[#1A120B] hover:border-[#D97706] transition-colors group"
            >
              <Package size={20} className="text-[#F59E0B] mb-3" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F59E0B] block">
                Ahorra hasta -25%
              </span>
              <h3 className="text-base font-extrabold text-white mt-0.5">
                Packs Degustación & Promos
              </h3>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                Combos de 3 orígenes, packs de 1 kg para casa y oficina con envío gratis en Lima.
              </p>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. WOOCOMMERCE FEATURED STORE GRID */}
      <section id="tienda-destacada" className="py-16 bg-[#FAF8F5] border-b border-[#E7E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 text-left">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B45309] block">
                Tienda Online · Tueste Semanal
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] mt-1">
                Nuestros Lotes Disponibles Hoy
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {COFFEE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer border ${
                    activeCategory === cat.id
                      ? 'bg-[#1A120B] text-white border-[#1A120B]'
                      : 'bg-white text-[#5C4F46] border-[#E7E1D8] hover:border-[#1A120B]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/tienda"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white hover:bg-[#1A120B] text-[#1A120B] hover:text-white border border-[#1A120B] text-xs font-extrabold uppercase tracking-wider transition-colors"
            >
              <span>Abrir Tienda Completa con Filtros Avanzados</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. HIGH-CONVERTING PROMO PACK BANNER */}
      <section className="py-16 bg-white border-b border-[#E7E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl overflow-hidden bg-[#1A120B] text-white border border-stone-800 grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 space-y-5 text-left">
              <span className="inline-block px-3 py-1 rounded bg-[#B45309] text-white text-[10px] font-extrabold uppercase tracking-widest">
                Promo Estrella · Ahorra S/ 34.00
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Pack Explorador: <span className="text-[#F59E0B]">3 Orígenes de Exportación</span> en un Solo Envío
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Prueba los tres perfiles emblemáticos del Perú (750g en total):{' '}
                <strong className="text-white">Geisha San Ignacio 89.5 SCA</strong>,{' '}
                <strong className="text-white">Bourbon Rojo Villa Rica Honey</strong> y{' '}
                <strong className="text-white">Caturra Orgánico Chanchamayo</strong>.
              </p>

              <ul className="space-y-2 text-xs text-stone-200 font-semibold">
                {explorerPack.packContents?.map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#F59E0B] shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div>
                  <span className="text-xs text-stone-400 line-through block num-tabular">
                    Antes {formatPEN(explorerPack.oldPrice250g || 153)}
                  </span>
                  <span className="text-3xl font-extrabold text-[#F59E0B] num-tabular">
                    {formatPEN(explorerPack.price250g)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(explorerPack, '250g', 'Grano Entero', 1)}
                  className="px-6 py-3.5 rounded-md bg-[#C26D2D] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
                >
                  <ShoppingBag size={14} />
                  <span>Añadir Pack al Carrito</span>
                </button>

                <Link
                  to="/promos"
                  className="text-xs font-bold text-stone-300 hover:text-white underline"
                >
                  Ver todas las promos →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 h-full min-h-[300px] lg:min-h-[420px]">
              <img
                src="/images/coffee/prod-pack-tasting.png"
                alt="Pack Explorador 3 Orígenes de Café Peruano"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERUVIAN ORIGINS & TERROIRS SECTION */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E7E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1F4E3D] block">
                Trazabilidad Directa de Finca
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] leading-tight">
                Cuatro Regiones Cafetaleras de Altura en los Andes Peruanos
              </h2>
              <p className="text-sm text-[#5C4F46] leading-relaxed">
                Cada microclima andino otorga una huella sensorial irrepetible. Compramos directamente a
                familias caficultoras pagando sobreprecio por calidad de exportación superior a 85 puntos SCA.
              </p>

              <div className="rounded-lg overflow-hidden border border-[#E7E1D8]">
                <img
                  src="/images/coffee/origin-andes.png"
                  alt="Plantación de café de altura en los Andes peruanos"
                  className="w-full aspect-16/10 object-cover"
                />
              </div>

              <Link
                to="/origenes"
                className="inline-flex items-center gap-2 text-xs font-extrabold text-[#1A120B] hover:text-[#B45309]"
              >
                <span>Conoce nuestros procesos Lavado, Honey y Natural</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {PERU_ORIGINS.map((o) => (
                <div
                  key={o.id}
                  className="p-5 rounded-lg bg-white border border-[#E7E1D8] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1F4E3D] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      {o.exportGrade}
                    </span>
                    <span className="text-[11px] font-bold text-[#B45309] flex items-center gap-1">
                      <Mountain size={12} />
                      {o.altitude}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#1A120B]">{o.region}</h3>
                  <p className="text-xs text-[#5C4F46] leading-relaxed">{o.profile}</p>
                  <div className="pt-2 border-t border-stone-100 text-[11px] font-bold text-stone-500 flex justify-between">
                    <span>Variedades: {o.varieties}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ROASTERY TRUST & REVIEWS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 4 Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <Flame size={20} className="text-[#B45309]" />
              <h3 className="text-sm font-extrabold text-[#1A120B]">Tostado Bajo Pedido</h3>
              <p className="text-xs text-[#5C4F46]">
                Nunca recibes café añejo de supermercado. Cada bolsa lleva su fecha exacta de tueste.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <ShieldCheck size={20} className="text-[#1F4E3D]" />
              <h3 className="text-sm font-extrabold text-[#1A120B]">Válvula Desgasificadora</h3>
              <p className="text-xs text-[#5C4F46]">
                Empaque tricapa con cierre hermético y válvula suiza que preserva intactos los aceites aromáticos.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <Truck size={20} className="text-[#B45309]" />
              <h3 className="text-sm font-extrabold text-[#1A120B]">Despacho Express Perú</h3>
              <p className="text-xs text-[#5C4F46]">
                Entrega en 24h en Lima Metropolitana (gratis desde S/ 120) y envíos asegurados a todo el Perú.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <Award size={20} className="text-[#1F4E3D]" />
              <h3 className="text-sm font-extrabold text-[#1A120B]">Molienda Calibrada</h3>
              <p className="text-xs text-[#5C4F46]">
                Lo enviamos en grano entero o molido al momento en molinos Mahlkönig según tu cafetera.
              </p>
            </div>
          </div>

          {/* Verified Customer Reviews */}
          <div>
            <div className="text-left mb-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B45309] block">
                Comunidad Cafetera Verificada
              </span>
              <h2 className="text-2xl font-extrabold text-[#1A120B] mt-1">
                Lo que Dicen Quienes Toman Origen Alto
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              {CUSTOMER_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-0.5 text-[#D97706]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="#D97706" />
                      ))}
                    </div>
                    <p className="text-xs text-[#29211B] leading-relaxed font-medium">
                      "{rev.comment}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E7E1D8] flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-extrabold text-[#1A120B] block">{rev.name}</span>
                      <span className="text-stone-500">{rev.city}</span>
                    </div>
                    <span className="font-bold text-[#1F4E3D] text-right">{rev.product}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
