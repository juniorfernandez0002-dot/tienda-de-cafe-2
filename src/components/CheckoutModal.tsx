import React, { useState } from 'react';
import { X, CheckCircle2, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CheckoutModal: React.FC = () => {
  const { isCheckoutOpen, setCheckoutOpen, cart, total, formatPEN, createOrder } = useShop();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Miraflores');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'yape' | 'tarjeta' | 'transferencia'>('yape');
  const [orderCode, setOrderCode] = useState<string | null>(null);

  if (!isCheckoutOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const methodLabel =
      paymentMethod === 'yape'
        ? 'Yape / Plin'
        : paymentMethod === 'tarjeta'
        ? 'Tarjeta Crédito/Débito'
        : 'Transferencia BCP/BBVA';
    const created = createOrder({
      customerName: fullName,
      phone,
      email,
      district,
      address,
      paymentMethod: methodLabel,
    });
    setOrderCode(created.id);
  };

  const handleClose = () => {
    setOrderCode(null);
    setCheckoutOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#1A120B]/70 backdrop-blur-xs" onClick={handleClose} />

      <div className="relative z-10 w-full max-w-xl bg-white rounded-xl border border-[#E7E1D8] overflow-hidden max-h-[90vh] flex flex-col text-left">
        {/* Header */}
        <div className="px-6 py-4 bg-[#1A120B] text-white flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-white">Finalizar Compra Segura</h2>
            <p className="text-[11px] text-stone-300">
              ORIGEN ALTO · Tostaduría de Especialidad · Despacho en 24h
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-md text-stone-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {orderCode ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-[#1F4E3D] flex items-center justify-center mx-auto">
                <CheckCircle2 size={30} />
              </div>
              <h3 className="text-xl font-extrabold text-[#1A120B]">¡Pedido Confirmado!</h3>
              <p className="text-xs text-[#5C4F46] max-w-md mx-auto leading-relaxed">
                Hemos registrado tu pedido con código{' '}
                <strong className="text-[#1A120B] font-extrabold">{orderCode}</strong>. Te enviaremos
                el comprobante y el seguimiento de tueste fresco a <strong>{email}</strong>.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-3 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Volver a la Tienda
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Order Summary Pill */}
              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] flex items-center justify-between text-xs">
                <span className="font-bold text-[#5C4F46]">
                  {cart.reduce((a, b) => a + b.quantity, 0)} producto(s) en tu orden
                </span>
                <span className="text-base font-extrabold text-[#1A120B] num-tabular">
                  Total: {formatPEN(total)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    Nombre y Apellidos *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Andrea Salazar"
                    className="w-full px-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    WhatsApp / Celular *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+51 999 000 000"
                    className="w-full px-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full px-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    Distrito / Ciudad *
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-bold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md"
                  >
                    <option value="Miraflores">Miraflores</option>
                    <option value="San Isidro">San Isidro</option>
                    <option value="Barranco">Barranco</option>
                    <option value="Surco">Santiago de Surco</option>
                    <option value="San Borja">San Borja</option>
                    <option value="La Molina">La Molina</option>
                    <option value="Otro distrito Lima">Otro distrito de Lima</option>
                    <option value="Provincia (Shalom / Olva)">Envío a Provincia (Shalom / Olva)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                  Dirección Exacta de Entrega *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Av. / Calle, Nro., Dpto. y referencia"
                  className="w-full px-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md"
                />
              </div>

              {/* Payment Methods */}
              <div>
                <span className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1.5">
                  Método de Pago
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'yape', label: 'Yape / Plin' },
                    { id: 'tarjeta', label: 'Tarjeta Crédito/Débito' },
                    { id: 'transferencia', label: 'BCP / BBVA / Interbank' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as 'yape' | 'tarjeta' | 'transferencia')}
                      className={`py-2.5 px-2 rounded-md border text-[11px] font-extrabold cursor-pointer transition-colors ${
                        paymentMethod === m.id
                          ? 'bg-[#1A120B] text-white border-[#1A120B]'
                          : 'bg-[#FAF8F5] text-[#29211B] border-[#E7E1D8]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={13} className="text-[#1F4E3D]" />
                  Pago encriptado SSL
                </span>
                <span className="flex items-center gap-1">
                  <Truck size={13} className="text-[#B45309]" />
                  Boleta o Factura SUNAT
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-md bg-[#B45309] hover:bg-[#1A120B] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <CreditCard size={15} />
                <span>Confirmar Pedido · {formatPEN(total)}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
