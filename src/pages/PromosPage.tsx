import React from 'react';
import { Tag, Truck, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const PromosPage: React.FC = () => {
  const { products } = useShop();
  const promoProducts = products.filter((p) => p.isPromo || p.isPack);

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Promo Banner Header */}
        <div className="bg-[#1A120B] text-white rounded-xl p-8 sm:p-10 border border-stone-800 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#B45309] text-white text-[10px] font-extrabold uppercase tracking-widest">
            <Tag size={12} />
            <span>Ofertas Vigentes & Packs Degustación</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Promos y Packs de Ahorro en Café Recién Tostado
          </h1>
          <p className="text-sm text-stone-300 max-w-2xl">
            Aprovecha descuentos de hasta 22% en nuestros packs de 3 orígenes y combos de 1 kg. Además,
            aplica el cupón <strong className="text-[#F59E0B]">CAFE10</strong> en tu carrito para 10%
            adicional.
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-stone-200">
            <span className="flex items-center gap-1.5">
              <Truck size={14} className="text-[#F59E0B]" />
              Envío Gratis en Lima desde S/ 120
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#22C55E]" />
              Tueste fresco garantizado en todos los packs
            </span>
          </div>
        </div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {promoProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
