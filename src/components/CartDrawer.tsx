import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Tag, ArrowRight, MessageSquare } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { STORE_INFO } from '../data/coffeeData';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    shippingCost,
    total,
    formatPEN,
    buildWhatsAppUrl,
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, STORE_INFO.freeShippingThreshold - (subtotal - discountAmount));
  const freeShippingProgress = Math.min(
    100,
    ((subtotal - discountAmount) / STORE_INFO.freeShippingThreshold) * 100
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyCoupon(couponInput);
    if (ok) {
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Cupón inválido. Prueba con CAFE10 (-10%).');
    }
  };

  const handleWhatsAppCart = () => {
    const lines = cart.map(
      (i) =>
        `• ${i.quantity}x ${i.product.name} (${i.product.isPack ? 'Pack' : i.weight}, ${i.grind}) — ${formatPEN(
          i.unitPrice * i.quantity
        )}`
    );
    const msg = `Hola ORIGEN ALTO, deseo confirmar mi pedido desde la tienda web:\n\n${lines.join(
      '\n'
    )}\n\nSubtotal: ${formatPEN(subtotal)}${
      discountAmount > 0 ? `\nDescuento (${appliedCoupon}): -${formatPEN(discountAmount)}` : ''
    }\nEnvío: ${shippingCost === 0 ? 'GRATIS' : formatPEN(shippingCost)}\nTOTAL: ${formatPEN(total)}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1A120B]/60 backdrop-blur-xs"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Carrito de compras"
        className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#E7E1D8] text-left"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#1A120B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-[#F59E0B]" />
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                Tu Carrito de Café
              </h2>
              <span className="text-[11px] text-stone-300">
                Tueste fresco bajo pedido · Lima & Perú
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-1.5 rounded-md text-stone-300 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Cerrar carrito"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-5 py-3 bg-[#FAF8F5] border-b border-[#E7E1D8] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#1A120B]">
            <span className="flex items-center gap-1.5">
              <Truck size={14} className="text-[#1F4E3D]" />
              {remainingForFreeShipping === 0 && cart.length > 0 ? (
                <span className="text-[#1F4E3D]">¡Tienes Envío Gratis en Lima!</span>
              ) : (
                <span>
                  Te faltan <strong>{formatPEN(remainingForFreeShipping)}</strong> para Envío Gratis
                </span>
              )}
            </span>
          </div>
          <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1F4E3D] transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#FAF8F5] border border-[#E7E1D8] flex items-center justify-center text-stone-400">
                <ShoppingBag size={24} />
              </div>
              <p className="text-sm font-extrabold text-[#1A120B]">Tu carrito está vacío</p>
              <p className="text-xs text-[#5C4F46] max-w-xs">
                Explora nuestros micro-lotes Geisha, Bourbon Honey, cafés orgánicos de exportación y packs con descuento.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="px-5 py-2.5 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Seguir Comprando
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] flex gap-3 items-start"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-md object-cover border border-[#E7E1D8] shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-extrabold text-[#1A120B] leading-snug line-clamp-2">
                      {item.product.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="text-stone-400 hover:text-red-600 cursor-pointer shrink-0"
                      aria-label="Eliminar producto"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#5C4F46] font-semibold">
                    {item.product.isPack ? 'Pack Especial' : item.weight} · {item.grind}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center border border-[#E7E1D8] rounded bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="px-2 py-1 text-stone-600 hover:bg-stone-100 cursor-pointer"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2.5 text-xs font-extrabold text-[#1A120B] num-tabular">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="px-2 py-1 text-stone-600 hover:bg-stone-100 cursor-pointer"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="text-xs font-extrabold text-[#1A120B] num-tabular">
                      {formatPEN(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout Actions */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E7E1D8] space-y-3.5">
            {/* Coupon Box */}
            {!appliedCoupon ? (
              <form onSubmit={handleApplyCoupon} className="space-y-1">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Cupón de descuento (ej. CAFE10)"
                      className="w-full pl-8 pr-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md focus:outline-none focus:border-[#1A120B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-md bg-stone-200 hover:bg-[#1A120B] hover:text-white text-[#1A120B] text-xs font-extrabold cursor-pointer transition-colors"
                  >
                    Aplicar
                  </button>
                </div>
                {couponError && <p className="text-[11px] font-semibold text-red-600">{couponError}</p>}
              </form>
            ) : (
              <div className="flex items-center justify-between px-3 py-2 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#1F4E3D]">
                <span>Cupón {appliedCoupon} aplicado (-10%)</span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-[11px] underline cursor-pointer"
                >
                  Quitar
                </button>
              </div>
            )}

            {/* Totals Breakdown */}
            <div className="space-y-1 text-xs font-semibold text-[#5C4F46]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="num-tabular text-[#1A120B]">{formatPEN(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#1F4E3D]">
                  <span>Descuento ({appliedCoupon})</span>
                  <span className="num-tabular">-{formatPEN(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Envío Lima Metropolitana</span>
                <span className="num-tabular text-[#1A120B]">
                  {shippingCost === 0 ? 'GRATIS' : formatPEN(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E7E1D8] text-base font-extrabold text-[#1A120B]">
                <span>Total a Pagar</span>
                <span className="num-tabular">{formatPEN(total)}</span>
              </div>
            </div>

            {/* Dual Checkout Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutOpen(true);
                }}
                className="w-full py-3 px-4 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Finalizar Pedido (Checkout)</span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={handleWhatsAppCart}
                className="w-full py-2.5 px-4 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <MessageSquare size={14} />
                <span>Pedir este Carrito por WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
