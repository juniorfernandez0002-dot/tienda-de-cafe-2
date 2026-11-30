import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PERU_ORIGINS } from '../data/coffeeData';

export const OrigenesPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="bg-[#1A120B] text-white rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-stone-800">
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F59E0B] block">
              Trazabilidad & Calidades de Exportación
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Orígenes Peruanos y Escala Internacional SCA
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed">
              Perú es uno de los principales exportadores mundiales de café arábica orgánico y de
              especialidad. Trabajamos exclusivamente con granos seleccionados a mano sobre los 1,650 msnm.
            </p>
          </div>
          <div className="lg:col-span-5 min-h-[240px]">
            <img
              src="/images/coffee/origin-andes.png"
              alt="Cafetales de altura en los Andes peruanos"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PERU_ORIGINS.map((o) => (
            <div
              key={o.id}
              id={o.id}
              className="bg-white rounded-xl border border-[#E7E1D8] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-[#1F4E3D] text-[10px] font-extrabold uppercase">
                  {o.exportGrade}
                </span>
                <span className="text-xs font-extrabold text-[#B45309] flex items-center gap-1">
                  <Mountain size={14} />
                  {o.altitude}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-[#1A120B]">{o.region}</h2>
              <p className="text-sm text-[#5C4F46] leading-relaxed">{o.profile}</p>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-stone-100 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Variedades</span>
                  <span className="font-extrabold text-[#1A120B]">{o.varieties}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Cosecha</span>
                  <span className="font-extrabold text-[#1A120B]">{o.harvest}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SCA Quality Scale */}
        <div id="calidades" className="bg-white rounded-xl border border-[#E7E1D8] p-7 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B45309] block">
              Estándar Specialty Coffee Association
            </span>
            <h2 className="text-2xl font-extrabold text-[#1A120B]">
              ¿Qué Significa Calidad de Exportación SCA?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <Award size={20} className="text-[#1F4E3D]" />
              <h3 className="text-base font-extrabold text-[#1A120B]">85 – 87.5 pts · Especialidad</h3>
              <p className="text-xs text-[#5C4F46] leading-relaxed">
                Cero defectos primarios en muestra de 350g. Taza limpia, dulce y aromática muy superior al
                café comercial tradicional.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <Award size={20} className="text-[#B45309]" />
              <h3 className="text-base font-extrabold text-[#1A120B]">88 – 90+ pts · Micro-lote</h3>
              <p className="text-xs text-[#5C4F46] leading-relaxed">
                Lotes excepcionales de variedades Geisha y Bourbon con procesos Honey o Anaeróbicos
                destinados a cafeterías de especialidad en Europa y Asia.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
              <CheckCircle2 size={20} className="text-[#1F4E3D]" />
              <h3 className="text-base font-extrabold text-[#1A120B]">Grado 1 Orgánico</h3>
              <p className="text-xs text-[#5C4F46] leading-relaxed">
                Cosecha selectiva de cerezas maduras bajo sombra natural, con certificaciones orgánicas
                auditadas para exportación directa.
              </p>
            </div>
          </div>

          <Link
            to="/tienda"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
          >
            <span>Explorar Cafés por Puntaje SCA</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
