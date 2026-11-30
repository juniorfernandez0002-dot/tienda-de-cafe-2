import React, { useState } from 'react';
import { CheckCircle2, Flame, Truck, Award, Send } from 'lucide-react';

export const MayoristasPage: React.FC = () => {
  const [business, setBusiness] = useState('');
  const [contact, setContact] = useState('');
  const [volume, setVolume] = useState('10 – 25 kg / mes');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B45309] block">
              Programa B2B · Tostaduría Directa
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1A120B] leading-tight">
              Café de Especialidad al Por Mayor para Cafeterías, Hoteles y Oficinas
            </h1>
            <p className="text-sm text-[#5C4F46] leading-relaxed">
              Abastecemos tu barra con perfiles de tueste consistentes semana a semana, asesoría de
              calibración de molinos y tarifas directas de exportador desde 5 kg mensuales.
            </p>

            <div className="space-y-2.5 pt-2 text-xs font-bold text-[#1A120B]">
              <div className="flex items-center gap-2">
                <Flame size={15} className="text-[#B45309]" />
                <span>Curvas de tueste personalizadas para espresso o filtrados</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={15} className="text-[#1F4E3D]" />
                <span>Catación y kit de muestras sin costo para tu negocio</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={15} className="text-[#B45309]" />
                <span>Despacho programado semanal en Lima y envíos a provincia</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-xl border border-[#E7E1D8] p-7">
            {sent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 size={36} className="text-[#1F4E3D] mx-auto" />
                <h2 className="text-xl font-extrabold text-[#1A120B]">Solicitud Recibida</h2>
                <p className="text-xs text-[#5C4F46]">
                  Nuestro maestro tostador te contactará en menos de 24 horas para coordinar tu kit de
                  muestras y lista de precios mayorista.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <h2 className="text-lg font-extrabold text-[#1A120B]">
                  Solicita Tu Kit de Muestras Mayorista
                </h2>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    Nombre de la Cafetería / Empresa *
                  </label>
                  <input
                    type="text"
                    required
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Ej. Café Miraflores / Oficina Corporativa"
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    WhatsApp o Correo de Contacto *
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+51 999 000 000 / correo@empresa.pe"
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-1">
                    Volumen Estimado Mensual
                  </label>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-bold"
                  >
                    <option value="5 – 10 kg / mes">5 – 10 kg / mes</option>
                    <option value="10 – 25 kg / mes">10 – 25 kg / mes</option>
                    <option value="25 – 60 kg / mes">25 – 60 kg / mes</option>
                    <option value="Más de 60 kg / mes">Más de 60 kg / mes</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white font-extrabold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2 transition-colors"
                >
                  <Send size={14} />
                  <span>Solicitar Catálogo Mayorista</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
