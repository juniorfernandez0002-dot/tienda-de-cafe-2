import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, Clock, CheckCircle2, MapPin } from 'lucide-react';
import { BrandLogoOrigen } from './BrandLogoOrigen';
import { STORE_INFO } from '../data/coffeeData';
import { useShop } from '../context/ShopContext';
import { LibroReclamacionesModal } from './LibroReclamacionesModal';

export const Footer: React.FC = () => {
  const { products } = useShop();
  const [isLibroOpen, setIsLibroOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#1A120B] text-white pt-16 pb-10 border-t border-stone-800 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Level 1: Institutional Roastery Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-stone-800 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <BrandLogoOrigen className="w-11 h-11 shrink-0" light size={44} />
                <div>
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight block text-white">
                    ORIGEN ALTO
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] block">
                    Tostaduría & Exportadora de Café de Especialidad del Perú
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-2xl">
                Seleccionamos micro-lotes de altura (1,650 a 2,050 msnm) directamente con familias
                productoras de Cajamarca, Villa Rica, Cusco y Amazonas. Tostamos bajo curva artesanal
                cada semana en Miraflores para garantizar frescura de exportación en cada taza.
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-stone-300">
                <span className="px-2.5 py-1 rounded bg-white/5 border border-stone-700 flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[#F59E0B]" />
                  Puntaje SCA 85–90 pts
                </span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-stone-700 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#22C55E]" />
                  Certificación Orgánica USDA / UE
                </span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-stone-700">
                  RUC: {STORE_INFO.ruc}
                </span>
              </div>
            </div>

            {/* Right: Direct Contact & Libro de Reclamaciones */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
              <div className="bg-[#26180F] border border-stone-800 rounded-lg p-4 w-full max-w-sm space-y-2 text-xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F59E0B] block">
                  Atención al Cliente & Pedidos
                </span>
                <div className="flex items-center gap-2 text-stone-200 font-bold">
                  <Phone size={13} className="text-[#F59E0B]" />
                  <span>{STORE_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-stone-300">
                  <Mail size={13} className="text-[#F59E0B]" />
                  <span>{STORE_INFO.email}</span>
                </div>
                <div className="flex items-center gap-2 text-stone-400 text-[11px]">
                  <Clock size={13} className="text-[#F59E0B]" />
                  <span>{STORE_INFO.hours}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsLibroOpen(true)}
                className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-stone-700 rounded-lg px-4 py-2.5 transition-colors cursor-pointer w-full max-w-sm"
              >
                <img
                  src="/images/brands/libro-reclamaciones.webp"
                  alt="Libro de Reclamaciones"
                  className="h-9 w-auto rounded bg-white p-0.5 shrink-0"
                />
                <div className="text-left">
                  <span className="text-xs font-extrabold text-white block">
                    Libro de Reclamaciones
                  </span>
                  <span className="text-[10px] text-stone-400 block">
                    Ley N° 29571 · INDECOPI · Hoja Virtual →
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Level 2: 5 Structured E-Commerce Directory Columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-xs">
            {/* Col 1: Tienda */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Tienda Online
              </h3>
              <ul className="space-y-2 text-stone-300 font-medium">
                <li><Link to="/tienda" className="hover:text-white">Ver todo el catálogo ({products.length})</Link></li>
                <li><Link to="/tienda?categoria=microlotes" className="hover:text-white">Micro-lotes Geisha 88+ SCA</Link></li>
                <li><Link to="/tienda?categoria=especialidad" className="hover:text-white">Especialidad de Altura</Link></li>
                <li><Link to="/tienda?categoria=organico" className="hover:text-white">Orgánico de Exportación</Link></li>
                <li><Link to="/tienda?categoria=espresso" className="hover:text-white">Blends para Espresso</Link></li>
              </ul>
            </div>

            {/* Col 2: Variedades */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Variedades & Orígenes
              </h3>
              <ul className="space-y-2 text-stone-300 font-medium">
                <li><Link to="/origenes#cajamarca" className="hover:text-white">San Ignacio, Cajamarca</Link></li>
                <li><Link to="/origenes#villa-rica" className="hover:text-white">Villa Rica, Oxapampa</Link></li>
                <li><Link to="/origenes#cusco" className="hover:text-white">Quillabamba, Cusco</Link></li>
                <li><Link to="/origenes#amazonas" className="hover:text-white">Rodríguez de Mendoza</Link></li>
                <li><Link to="/origenes#calidades" className="hover:text-white">Escala SCA Exportación</Link></li>
              </ul>
            </div>

            {/* Col 3: Promos & Packs */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Promos & Empresas
              </h3>
              <ul className="space-y-2 text-stone-300 font-medium">
                <li><Link to="/promos" className="hover:text-white">Pack Explorador (-22%)</Link></li>
                <li><Link to="/promos" className="hover:text-white">Pack Barista Casa 1kg</Link></li>
                <li><Link to="/mayoristas" className="hover:text-white">Venta Mayorista Cafeterías</Link></li>
                <li><Link to="/mayoristas" className="hover:text-white">Café para Oficinas Lima</Link></li>
              </ul>
            </div>

            {/* Col 4: Tostaduría & Barras */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Tostaduría & Barras
              </h3>
              <ul className="space-y-2.5 text-stone-300 font-medium">
                <li className="flex items-start gap-1.5">
                  <MapPin size={13} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <span><strong>Miraflores:</strong> {STORE_INFO.roasteryAddress}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <MapPin size={13} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <span><strong>Barranco:</strong> {STORE_INFO.barrancoBarAddress}</span>
                </li>
              </ul>
            </div>

            {/* Col 5: Pagos & Garantía */}
            <div className="space-y-3 col-span-2 md:col-span-1">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Medios de Pago
              </h3>
              <div className="flex flex-wrap gap-1.5">
                <img src="/images/brands/visa.png" alt="Visa" className="h-6 bg-white rounded px-1.5 py-0.5 object-contain" />
                <img src="/images/brands/mastercard.png" alt="Mastercard" className="h-6 bg-white rounded px-1.5 py-0.5 object-contain" />
                <img src="/images/brands/amex.png" alt="Amex" className="h-6 bg-white rounded px-1.5 py-0.5 object-contain" />
                <img src="/images/brands/diners-card.png" alt="Diners" className="h-6 bg-[#26180F] border border-stone-700 rounded px-1.5 py-0.5 object-contain" />
              </div>
              <p className="text-[11px] text-stone-400">
                Aceptamos Yape, Plin, BCP, BBVA, Interbank y Scotiabank. Emitimos Boleta y Factura electrónica.
              </p>
            </div>
          </div>

          {/* Level 3: Bottom Legal Bar & Discreet Agency Credit */}
          <div className="pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:pr-24 text-stone-400">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold">
                © 2026 {STORE_INFO.legalName} · Todos los derechos reservados.
              </p>
              <p className="text-[9.5px] text-stone-500 font-medium">
                Diseñado & Desarrollado por My Friend Inc.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-stone-400">
              <Link to="/admin" className="hover:text-[#F59E0B] font-bold">
                Panel Admin (Demo)
              </Link>
              <span>·</span>
              <span>Envíos a todo el Perú</span>
              <span>·</span>
              <button
                type="button"
                onClick={() => setIsLibroOpen(true)}
                className="hover:text-white underline cursor-pointer"
              >
                Libro de Reclamaciones
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LibroReclamacionesModal isOpen={isLibroOpen} onClose={() => setIsLibroOpen(false)} />
    </>
  );
};
