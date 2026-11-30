import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import {
  CoffeeProduct,
  COFFEE_PRODUCTS,
  GrindOption,
  WeightOption,
  getPriceForWeight,
  STORE_INFO,
} from '../data/coffeeData';
import {
  DemoOrder,
  INITIAL_DEMO_ORDERS,
  OrderStatus,
} from '../data/adminDemoData';

export interface CartItem {
  key: string; // productId + weight + grind
  product: CoffeeProduct;
  weight: WeightOption;
  grind: GrindOption;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderInput {
  customerName: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  paymentMethod: 'Yape / Plin' | 'Tarjeta Crédito/Débito' | 'Transferencia BCP/BBVA';
  notes?: string;
}

export interface ManualOrderInput {
  customerName: string;
  phone: string;
  district: string;
  address: string;
  paymentMethod: DemoOrder['paymentMethod'];
  productId: string;
  quantity: number;
  weight: WeightOption | 'Pack';
  grind: GrindOption;
  notes?: string;
}

interface ShopContextType {
  // Live Catalog CRUD
  products: CoffeeProduct[];
  addProduct: (input: Omit<CoffeeProduct, 'id' | 'slug'>) => CoffeeProduct;
  updateProduct: (id: string, updates: Partial<CoffeeProduct>) => void;
  deleteProduct: (id: string) => void;
  adjustStock: (id: string, delta: number) => void;

  // Live Orders & Tracking
  orders: DemoOrder[];
  createOrder: (input: CreateOrderInput) => DemoOrder;
  addManualOrder: (input: ManualOrderInput) => DemoOrder | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderTracking: (orderId: string, trackingCode: string, courier: string) => void;
  resetDemoData: () => void;

  // Cart & Checkout
  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  addToCart: (product: CoffeeProduct, weight: WeightOption, grind: GrindOption, qty?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  couponCode: string;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  discountAmount: number;
  shippingCost: number;
  total: number;
  formatPEN: (amount: number) => string;
  buildWhatsAppUrl: (customMsg?: string) => string;
  toastMessage: string | null;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const LS_PRODUCTS_KEY = 'origen_alto_products_v1';
const LS_ORDERS_KEY = 'origen_alto_orders_v1';
const LS_CART_KEY = 'origen_alto_cart_v1';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 1. Live Products State
  const [products, setProducts] = useState<CoffeeProduct[]>(() => {
    try {
      const saved = window.localStorage.getItem(LS_PRODUCTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CoffeeProduct[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return COFFEE_PRODUCTS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LS_PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // ignore quota errors
    }
  }, [products]);

  // 2. Live Orders State
  const [orders, setOrders] = useState<DemoOrder[]>(() => {
    try {
      const saved = window.localStorage.getItem(LS_ORDERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DemoOrder[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_DEMO_ORDERS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LS_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore quota errors
    }
  }, [orders]);

  // 3. Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(LS_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LS_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // --- Product CRUD ---
  const addProduct = (input: Omit<CoffeeProduct, 'id' | 'slug'>): CoffeeProduct => {
    const baseSlug = slugify(input.name) || 'cafe-lote';
    const uniqueSuffix = Date.now().toString().slice(-4);
    const newProduct: CoffeeProduct = {
      ...input,
      id: `${baseSlug}-${uniqueSuffix}`,
      slug: `${baseSlug}-${uniqueSuffix}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Producto creado: ${newProduct.name}`);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<CoffeeProduct>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast('Producto actualizado en la tienda');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((item) => item.product.id !== id));
    showToast('Producto eliminado del catálogo');
  };

  const adjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stockCount: Math.max(0, p.stockCount + delta) } : p
      )
    );
  };

  // --- Cart Operations ---
  const addToCart = (
    product: CoffeeProduct,
    weight: WeightOption = '250g',
    grind: GrindOption = 'Grano Entero',
    qty: number = 1
  ) => {
    const effectiveWeight: WeightOption = product.isPack ? '250g' : weight;
    const key = `${product.id}__${effectiveWeight}__${grind}`;
    const unitPrice = getPriceForWeight(product, effectiveWeight);

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          weight: effectiveWeight,
          grind,
          quantity: qty,
          unitPrice,
        },
      ];
    });

    showToast(`Añadido: ${product.name}`);
    setCartOpen(true);
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const applyCoupon = (code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    setCouponCode(normalized);
    if (normalized === 'CAFE10' || normalized === 'ORIGEN10') {
      setAppliedCoupon(normalized);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const discountAmount = appliedCoupon ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingCost =
    afterDiscount === 0 || afterDiscount >= STORE_INFO.freeShippingThreshold ? 0 : 12;
  const total = afterDiscount + shippingCost;

  // --- Orders Operations ---
  const createOrder = (input: CreateOrderInput): DemoOrder => {
    const randomNum = Math.floor(10000 + Math.random() * 89999);
    const id = `OA-2026-${randomNum}`;
    const now = new Date();
    const formattedDate = `${now.getDate()} ${now.toLocaleString('es-PE', { month: 'short' })} ${now.getFullYear()} · ${String(
      now.getHours()
    ).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const isProvince = input.district.toLowerCase().includes('provincia');
    const newOrder: DemoOrder = {
      id,
      createdAt: formattedDate,
      customerName: input.customerName,
      phone: input.phone,
      email: input.email,
      district: input.district,
      address: input.address,
      paymentMethod: input.paymentMethod,
      status: 'Pendiente',
      courier: isProvince ? 'Shalom Cargo Provincias' : 'Motorizado Lima Express',
      trackingCode: `OA-${isProvince ? 'PRV' : 'LIM'}-${randomNum}`,
      items: cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        weight: item.product.isPack ? 'Pack' : item.weight,
        grind: item.grind,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
      subtotal,
      discount: discountAmount,
      shipping: shippingCost,
      total,
      notes: input.notes || (appliedCoupon ? `Cupón ${appliedCoupon} aplicado.` : undefined),
    };

    // Decrement stock automatically for ordered items
    setProducts((prev) =>
      prev.map((p) => {
        const orderedQty = cart
          .filter((i) => i.product.id === p.id)
          .reduce((acc, i) => acc + i.quantity, 0);
        return orderedQty > 0 ? { ...p, stockCount: Math.max(0, p.stockCount - orderedQty) } : p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Pedido ${orderId} → ${status}`);
  };

  const addManualOrder = (input: ManualOrderInput): DemoOrder | null => {
    const prod = products.find((p) => p.id === input.productId);
    if (!prod) return null;

    const effectiveWeight: WeightOption = prod.isPack || input.weight === 'Pack' ? '250g' : input.weight;
    const unitPrice = getPriceForWeight(prod, effectiveWeight);
    const qty = Math.max(1, input.quantity);
    const orderSubtotal = unitPrice * qty;
    const isProvince = input.district.toLowerCase().includes('provincia');
    const orderShipping = orderSubtotal >= STORE_INFO.freeShippingThreshold ? 0 : 12;
    const orderTotal = orderSubtotal + orderShipping;

    const randomNum = Math.floor(10000 + Math.random() * 89999);
    const id = `OA-2026-${randomNum}`;
    const now = new Date();
    const formattedDate = `${now.getDate()} ${now.toLocaleString('es-PE', { month: 'short' })} ${now.getFullYear()} · ${String(
      now.getHours()
    ).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: DemoOrder = {
      id,
      createdAt: formattedDate,
      customerName: input.customerName.trim(),
      phone: input.phone.trim(),
      email: 'pedido.manual@origenalto.pe',
      district: input.district,
      address: input.address.trim(),
      paymentMethod: input.paymentMethod,
      status: 'Pendiente',
      courier: isProvince ? 'Shalom Cargo Provincias' : 'Motorizado Lima Express',
      trackingCode: `OA-${isProvince ? 'PRV' : 'LIM'}-${randomNum}`,
      items: [
        {
          productId: prod.id,
          name: prod.name,
          weight: prod.isPack ? 'Pack' : effectiveWeight,
          grind: input.grind,
          quantity: qty,
          unitPrice,
        },
      ],
      subtotal: orderSubtotal,
      discount: 0,
      shipping: orderShipping,
      total: orderTotal,
      notes: input.notes?.trim() || 'Pedido registrado manualmente desde Panel Admin.',
    };

    setProducts((prev) =>
      prev.map((p) =>
        p.id === prod.id ? { ...p, stockCount: Math.max(0, p.stockCount - qty) } : p
      )
    );
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Pedido manual ${id} registrado`);
    return newOrder;
  };

  const updateOrderTracking = (orderId: string, trackingCode: string, courier: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, trackingCode, courier } : o))
    );
    showToast(`Tracking actualizado para ${orderId}`);
  };

  const resetDemoData = () => {
    setProducts(COFFEE_PRODUCTS);
    setOrders(INITIAL_DEMO_ORDERS);
    showToast('Datos demo restaurados');
  };

  const formatPEN = (amount: number): string => {
    return `S/ ${amount.toLocaleString('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const buildWhatsAppUrl = (customMsg?: string): string => {
    const cleanPhone = STORE_INFO.phone.replace(/[^0-9]/g, '');
    const msg =
      customMsg ||
      'Hola ORIGEN ALTO, deseo consultar sobre sus cafés de especialidad de exportación y disponibilidad de tueste fresco.';
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,
        orders,
        createOrder,
        addManualOrder,
        updateOrderStatus,
        updateOrderTracking,
        resetDemoData,
        cart,
        isCartOpen,
        setCartOpen,
        isCheckoutOpen,
        setCheckoutOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        subtotal,
        couponCode,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        shippingCost,
        total,
        formatPEN,
        buildWhatsAppUrl,
        toastMessage,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = (): ShopContextType => {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return ctx;
};
