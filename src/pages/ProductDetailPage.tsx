import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  MessageSquare,
  Mountain,
  Award,
  Flame,
  CheckCircle2,
  Plus,
  Minus,
  Truck,
} from 'lucide-react';
import {
  GRIND_OPTIONS,
  GrindOption,
  WeightOption,
  WEIGHT_MULTIPLIERS,
  getPriceForWeight,
  getOldPriceForWeight,
} from '../data/coffeeData';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToCart, formatPEN, buildWhatsAppUrl } = useShop();

  const product = products.find((p) => p.slug === slug) || products[0];

  const [weight, setWeight] = useState<WeightOption>('250g');
  const [grind, setGrind] = useState<GrindOption>('Grano Entero');
  const [qty, setQty] = useState(1);

  const unitPrice = getPriceForWeight(product, weight);
  const oldPrice = getOldPriceForWeight(product, weight);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleWhatsAppOrder = () => {
    const msg = `Hola ORIGEN ALTO, deseo pedir ${qty}x "${product.name}" (${
      product.isPack ? 'Pack' : weight
    }, molienda: ${grind}) por ${formatPEN(unitPrice * qty)}.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Breadcrumb */}
        <Link
          to="/tienda"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5C4F46] hover:text-[#1A120B]"
        >
          <ArrowLeft size={14} />
          <span>Volver a la Tienda de Café</span>
        </Link>

        {/* WooCommerce Single Product Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Product Photography */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-xl border border-[#E7E1D8] overflow-hidden relative aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#1A120B] text-white text-xs font-extrabold">
                {product.scaScore} pts SCA · {product.exportGrade}
              </span>
            </div>

            {/* Sensory Profile Bars */}
            <div className="bg-white rounded-xl border border-[#E7E1D8] p-5 space-y-3">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309] block">
                Perfil Sensorial en Taza (Catación Q-Grader)
              </span>
              {[
                { label: 'Acidez', value: product.acidity },
                { label: 'Cuerpo', value: product.body },
                { label: 'Dulzor', value: product.sweetness },
              ].map((attr) => (
                <div key={attr.label} className="flex items-center gap-3 text-xs">
                  <span className="w-16 font-extrabold text-[#1A120B]">{attr.label}</span>
                  <div className="flex-1 flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`h-2 flex-1 rounded-sm ${
                          n <= attr.value ? 'bg-[#B45309]' : 'bg-stone-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="w-8 text-right font-extrabold text-stone-500 num-tabular">
                    {attr.value}/5
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Purchase & Technical Details */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-[#E7E1D8] p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-stone-100 pb-5">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                <span className="text-[#B45309]">{product.categoryLabel}</span>
                <span className="text-stone-300">·</span>
                <span className="text-[#1F4E3D]">{product.originRegion}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A120B] leading-tight">
                {product.name}
              </h1>
              <p className="text-xs font-semibold text-[#5C4F46]">{product.shortSubtitle}</p>

              {/* Price Display */}
              <div className="pt-2 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#1A120B] num-tabular">
                  {formatPEN(unitPrice)}
                </span>
                {oldPrice && (
                  <span className="text-base text-stone-400 line-through font-bold num-tabular">
                    {formatPEN(oldPrice)}
                  </span>
                )}
                <span className="text-[11px] font-bold text-[#1F4E3D]">
                  Stock disponible ({product.stockCount} bolsas)
                </span>
              </div>
            </div>

            <p className="text-sm text-[#29211B] leading-relaxed">{product.description}</p>

            {/* Pack Contents if pack */}
            {product.isPack && product.packContents && (
              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A120B] block">
                  ¿Qué incluye este Pack?
                </span>
                <ul className="space-y-1.5 text-xs font-semibold text-[#5C4F46]">
                  {product.packContents.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-[#1F4E3D] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Weight Selector */}
            {!product.isPack && (
              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1A120B] block">
                  1. Presentación / Peso
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['250g', '500g', '1kg'] as WeightOption[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWeight(w)}
                      className={`p-3 rounded-lg border text-center cursor-pointer transition-colors ${
                        weight === w
                          ? 'bg-[#1A120B] text-white border-[#1A120B]'
                          : 'bg-[#FAF8F5] text-[#1A120B] border-[#E7E1D8] hover:border-[#1A120B]'
                      }`}
                    >
                      <span className="block text-sm font-extrabold">{WEIGHT_MULTIPLIERS[w].label}</span>
                      <span
                        className={`block text-[10px] font-bold mt-0.5 ${
                          weight === w ? 'text-[#F59E0B]' : 'text-[#1F4E3D]'
                        }`}
                      >
                        {WEIGHT_MULTIPLIERS[w].saveNote || formatPEN(getPriceForWeight(product, w))}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Grind Selector */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1A120B] block">
                {product.isPack ? '1.' : '2.'} Tipo de Molienda (Molido al instante)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {GRIND_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrind(g)}
                    className={`px-3 py-2 rounded-md border text-xs font-bold cursor-pointer transition-colors ${
                      grind === g
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FAF8F5] text-[#29211B] border-[#E7E1D8] hover:border-[#1A120B]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="inline-flex items-center justify-between border border-[#E7E1D8] rounded-md bg-[#FAF8F5] sm:w-32 px-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2 text-[#1A120B] cursor-pointer"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-extrabold text-[#1A120B] num-tabular">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-2 text-[#1A120B] cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, weight, grind, qty)}
                className="flex-1 py-3.5 px-6 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <ShoppingBag size={15} />
                <span>Añadir al Carrito</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="w-full py-3 px-4 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageSquare size={14} />
              <span>Pedir Directo por WhatsApp</span>
            </button>

            {/* Technical Origin Spec Sheet */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-100 text-xs">
              <div className="p-3 rounded bg-[#FAF8F5] border border-[#E7E1D8]">
                <span className="text-[10px] font-bold text-stone-500 uppercase block">Finca / Productor</span>
                <span className="font-extrabold text-[#1A120B]">{product.farmName}</span>
              </div>
              <div className="p-3 rounded bg-[#FAF8F5] border border-[#E7E1D8]">
                <span className="text-[10px] font-bold text-stone-500 uppercase block">Altitud & Proceso</span>
                <span className="font-extrabold text-[#1A120B] flex items-center gap-1">
                  <Mountain size={12} className="text-[#B45309]" />
                  {product.altitude} · {product.process}
                </span>
              </div>
              <div className="p-3 rounded bg-[#FAF8F5] border border-[#E7E1D8]">
                <span className="text-[10px] font-bold text-stone-500 uppercase block">Variedad & Tueste</span>
                <span className="font-extrabold text-[#1A120B] flex items-center gap-1">
                  <Flame size={12} className="text-[#B45309]" />
                  {product.variety} · {product.roast}
                </span>
              </div>
              <div className="p-3 rounded bg-[#FAF8F5] border border-[#E7E1D8]">
                <span className="text-[10px] font-bold text-stone-500 uppercase block">Envío</span>
                <span className="font-extrabold text-[#1F4E3D] flex items-center gap-1">
                  <Truck size={12} />
                  24h Lima / 48h Provincias
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-[#29211B]">
              <strong className="font-extrabold text-[#B45309] flex items-center gap-1 mb-0.5">
                <Award size={13} /> Recomendación del Barista:
              </strong>
              {product.brewingRecommendation}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="space-y-6 pt-8 border-t border-[#E7E1D8]">
          <h2 className="text-2xl font-extrabold text-[#1A120B]">También Te Puede Interesar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
