import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye, Mountain, Leaf } from 'lucide-react';
import {
  CoffeeProduct,
  WeightOption,
  getPriceForWeight,
  getOldPriceForWeight,
} from '../data/coffeeData';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: CoffeeProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, formatPEN } = useShop();
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('250g');

  const currentPrice = getPriceForWeight(product, selectedWeight);
  const oldPrice = getOldPriceForWeight(product, selectedWeight);

  return (
    <article className="bg-white rounded-lg border border-[#E7E1D8] hover:border-[#B45309] transition-colors flex flex-col overflow-hidden group text-left">
      {/* Product Image Area */}
      <div className="relative aspect-square bg-[#F5F1EB] overflow-hidden">
        <Link to={`/producto/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top-Left Promo or SCA Score Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.isPromo && product.promoLabel ? (
            <span className="px-2.5 py-1 rounded bg-[#B45309] text-white text-[10px] font-extrabold uppercase tracking-wider">
              {product.promoLabel}
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded bg-[#1A120B] text-white text-[10px] font-extrabold uppercase tracking-wider">
              {product.scaScore} pts SCA
            </span>
          )}
          {product.isOrganic && (
            <span className="px-2 py-0.5 rounded bg-[#1F4E3D] text-white text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
              <Leaf size={10} />
              <span>Orgánico</span>
            </span>
          )}
        </div>

        {/* Top-Right Quick View Link */}
        <Link
          to={`/producto/${product.slug}`}
          className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white/95 hover:bg-[#1A120B] text-[#1A120B] hover:text-white border border-[#E7E1D8] flex items-center justify-center transition-colors"
          aria-label={`Ver detalles de ${product.name}`}
        >
          <Eye size={14} />
        </Link>

        {/* Bottom Altitude & Region Strip */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1A120B]/85 to-transparent px-3 pt-6 pb-2.5 flex items-center justify-between text-[10px] font-bold text-white">
          <span className="truncate">{product.originRegion}</span>
          <span className="inline-flex items-center gap-1 text-amber-300 shrink-0 ml-2">
            <Mountain size={11} />
            {product.altitude}
          </span>
        </div>
      </div>

      {/* Product Info Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
            <span className="text-[#B45309] truncate">{product.variety}</span>
            <span className="text-stone-500 shrink-0">Tueste {product.roast}</span>
          </div>

          <Link to={`/producto/${product.slug}`} className="block">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-[#1A120B] group-hover:text-[#B45309] transition-colors leading-snug line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Tasting Notes */}
          <p className="text-[11px] text-[#5C4F46] font-medium line-clamp-1">
            Notas: {product.tastingNotes.slice(0, 3).join(' · ')}
          </p>

          {/* Roast Intensity Bar */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-[10px] font-bold text-stone-400 uppercase">Intensidad</span>
            <div className="flex items-center gap-1 flex-1">
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  className={`h-1.5 flex-1 rounded-sm ${
                    step <= product.roastIndex ? 'bg-[#6F3B1B]' : 'bg-stone-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Weight Selector (For single coffees) */}
        <div className="space-y-3 pt-2 border-t border-stone-100">
          {!product.isPack ? (
            <div className="grid grid-cols-3 gap-1">
              {(['250g', '500g', '1kg'] as WeightOption[]).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSelectedWeight(w)}
                  className={`py-1 rounded text-[11px] font-bold border transition-colors cursor-pointer ${
                    selectedWeight === w
                      ? 'bg-[#1A120B] text-white border-[#1A120B]'
                      : 'bg-[#FAF8F5] text-[#5C4F46] border-[#E7E1D8] hover:border-[#1A120B]'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          ) : (
            <div className="py-1 px-2 rounded bg-[#FAF8F5] border border-[#E7E1D8] text-[10px] font-bold text-[#1F4E3D] text-center">
              Pack Cerrado · Molienda a elección
            </div>
          )}

          {/* Price + Add to Cart */}
          <div className="flex items-center justify-between gap-2">
            <div>
              {oldPrice && (
                <span className="text-[11px] text-stone-400 line-through block leading-none num-tabular">
                  {formatPEN(oldPrice)}
                </span>
              )}
              <span className="text-lg font-extrabold text-[#1A120B] num-tabular leading-tight">
                {formatPEN(currentPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, selectedWeight, 'Grano Entero', 1)}
              className="px-3.5 py-2.5 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <ShoppingBag size={13} />
              <span>Añadir</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
