import React, { useState } from 'react';
import { X, CheckCircle2, FileText } from 'lucide-react';
import { STORE_INFO } from '../data/coffeeData';

interface LibroReclamacionesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LibroReclamacionesModal: React.FC<LibroReclamacionesModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [tipo, setTipo] = useState<'Reclamo' | 'Queja'>('Reclamo');
  const [nombre, setNombre] = useState('');
  const [dni, setDni] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [detalle, setDetalle] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedCode('LR-OA-2026-00184');
  };

  const handleClose = () => {
    setSubmittedCode(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#1A120B]/70 backdrop-blur-xs" onClick={handleClose} />
      <div className="relative z-10 w-full max-w-xl bg-white rounded-xl border border-[#E7E1D8] overflow-hidden max-h-[90vh] flex flex-col text-left">
        <div className="px-6 py-4 bg-[#1A120B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText size={18} className="text-[#F59E0B]" />
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                Libro de Reclamaciones Virtual
              </h2>
              <p className="text-[11px] text-stone-300">
                Ley N° 29571 · {STORE_INFO.legalName} · RUC {STORE_INFO.ruc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded text-stone-300 hover:text-white cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {submittedCode ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 size={36} className="text-[#1F4E3D] mx-auto" />
              <h3 className="text-lg font-extrabold text-[#1A120B]">Hoja Registrada Correctamente</h3>
              <p className="text-xs text-[#5C4F46]">
                Código de seguimiento oficial:{' '}
                <strong className="text-[#1A120B]">{submittedCode}</strong>. Recibirás respuesta en un
                plazo máximo de 15 días hábiles al correo <strong>{email}</strong>.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-md bg-[#1A120B] text-white text-xs font-extrabold cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-2">
                {(['Reclamo', 'Queja'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTipo(t)}
                    className={`py-2 rounded-md font-extrabold border cursor-pointer ${
                      tipo === t
                        ? 'bg-[#1A120B] text-white border-[#1A120B]'
                        : 'bg-[#FAF8F5] text-[#29211B] border-[#E7E1D8]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Nombre completo *"
                  className="px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                />
                <input
                  type="text"
                  required
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  placeholder="DNI / CE *"
                  className="px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Correo electrónico *"
                  className="px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                />
                <input
                  type="tel"
                  required
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="Teléfono *"
                  className="px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
                />
              </div>
              <textarea
                required
                rows={4}
                value={detalle}
                onChange={(e) => setDetalle(e.target.value)}
                placeholder="Detalle del reclamo o queja y pedido concreto..."
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E7E1D8] rounded-md font-semibold"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-md bg-[#1A120B] hover:bg-[#B45309] text-white font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Enviar Hoja de Reclamación
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
