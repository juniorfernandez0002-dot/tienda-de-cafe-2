import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  COFFEE_CATEGORIES,
  CoffeeCategory,
  RoastLevel,
} from '../data/coffeeData';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const TiendaPage: React.FC = () => {
  const { products } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCat, setSelectedCat] = useState<CoffeeCategory | 'todos'>(
    (searchParams.get('categoria') as CoffeeCategory) || 'todos'
  );
  const [selectedRoast, setSelectedRoast] = useState<RoastLevel | 'todos'>(
    (searchParams.get('tueste') as RoastLevel) || 'todos'
  );
  const [onlyOrganic, setOnlyOrganic] = useState(false);
  const [onlyPromos, setOnlyPromos] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'sca-desc'>('featured');

  useEffect(() => {
    const cat = (searchParams.get('categoria') as CoffeeCategory) || 'todos';
    const tueste = (searchParams.get('tueste') as RoastLevel) || 'todos';
    const q = searchParams.get('q') || '';
    setSelectedCat(cat);
    setSelectedRoast(tueste);
    setSearchTerm(q);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCat !== 'todos') {
      list = list.filter((p) => p.category === selectedCat);
    }
    if (selectedRoast !== 'todos') {
      list = list.filter((p) => p.roast === selectedRoast);
    }
    if (onlyOrganic) {
      list = list.filter((p) => p.isOrganic);
    }
    if (onlyPromos) {
      list = list.filter((p) => p.isPromo);
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.variety.toLowerCase().includes(q) ||
          p.originRegion.toLowerCase().includes(q) ||
          p.tastingNotes.some((n) => n.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price250g - b.price250g);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price250g - a.price250g);
    if (sortBy === 'sca-desc') list.sort((a, b) => b.scaScore - a.scaScore);

    return list;
  }, [selectedCat, selectedRoast, onlyOrganic, onlyPromos, searchTerm, sortBy]);

  const clearFilters = () => {
    setSelectedCat('todos');
    setSelectedRoast('todos');
    setOnlyOrganic(false);
    setOnlyPromos(false);
    setSearchTerm('');
    setSearchParams({});
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Store Header */}
        <div className="bg-[#1A120B] text-white rounded-xl p-7 sm:p-9 border border-stone-800 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F59E0B] block">
              Catálogo Oficial · Tueste Semanal
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Tienda de Café de Especialidad
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 max-w-2xl">
              Filtra por variedad (Geisha, Bourbon, Caturra, Typica), nivel de tueste, calidad de
              exportación SCA o packs promocionales.
            </p>
          </div>

          <div className="text-xs font-bold text-amber-300 shrink-0">
            Mostrando {filteredProducts.length} de {products.length} lotes
          </div>
        </div>

        {/* WooCommerce Layout: Left Sidebar + Right Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 bg-white rounded-lg border border-[#E7E1D8] p-5 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1A120B] flex items-center gap-1.5">
                <SlidersHorizontal size={14} className="text-[#B45309]" />
                Filtros de Tienda
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-[11px] font-bold text-[#B45309] hover:underline cursor-pointer"
              >
                Limpiar
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar variedad, nota, origen..."
                className="w-full pl-8 pr-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#E7E1D8] rounded-md focus:outline-none focus:border-[#1A120B]"
              />
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 block">
                Categoría / Calidad
              </span>
              <div className="space-y-1">
                {COFFEE_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCat(c.id)}
                    className={`w-full text-left px-3 py-2 rounded-md text-xs font-bold transition-colors cursor-pointer flex items-center justify-between ${
                      selectedCat === c.id
                        ? 'bg-[#1A120B] text-white'
                        : 'text-[#29211B] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Roast Level */}
            <div className="space-y-2 pt-3 border-t border-stone-100">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 block">
                Nivel de Tueste
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(['todos', 'Claro', 'Medio', 'Medio-Oscuro'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRoast(r)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-bold border cursor-pointer transition-colors ${
                      selectedRoast === r
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FAF8F5] text-[#29211B] border-[#E7E1D8]'
                    }`}
                  >
                    {r === 'todos' ? 'Todos' : r}
                  </button>
                ))}
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-2.5 pt-3 border-t border-stone-100 text-xs font-bold text-[#29211B]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyOrganic}
                  onChange={(e) => setOnlyOrganic(e.target.checked)}
                  className="accent-[#1F4E3D] w-4 h-4"
                />
                <span>Solo Orgánico Certificado</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyPromos}
                  onChange={(e) => setOnlyPromos(e.target.checked)}
                  className="accent-[#B45309] w-4 h-4"
                />
                <span>Solo Ofertas y Promos</span>
              </label>
            </div>
          </aside>

          {/* Main Catalog Area */}
          <div className="lg:col-span-9 space-y-5">
            {/* Top Sort Bar */}
            <div className="bg-white px-4 py-3 rounded-lg border border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-bold text-[#5C4F46]">
                {filteredProducts.length} resultado(s) encontrados
              </span>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="font-bold text-stone-500">
                  Ordenar por:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-[#FAF8F5] border border-[#E7E1D8] rounded-md px-3 py-1.5 font-extrabold text-[#1A120B] cursor-pointer"
                >
                  <option value="featured">Destacados</option>
                  <option value="sca-desc">Mayor Puntaje SCA</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-lg border border-[#E7E1D8] p-12 text-center space-y-3">
                <p className="text-base font-extrabold text-[#1A120B]">
                  No encontramos cafés con esos filtros
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1A120B] text-white text-xs font-extrabold cursor-pointer"
                >
                  <X size={13} />
                  <span>Restablecer filtros</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
