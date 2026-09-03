import React, { useState } from 'react';
import { Search, ChevronRight, CheckCircle2, CreditCard, Sparkles, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TRAMITES_LIST } from '../../data/tramitesData';
import { Tramite, TramiteCategory } from '../../types/tramites';
import { Badge } from '../common/Badge';
import { formatPEN } from '../../utils/formatters';

interface TramitesListViewProps {
  onSelectTramite: (tramite: Tramite) => void;
}

export const TramitesListView: React.FC<TramitesListViewProps> = ({ onSelectTramite }) => {
  const { checklists, searchQuery, setSearchQuery } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const categories: { id: string; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'pasaporte', label: 'Pasaporte' },
    { id: 'residencia', label: 'Residencia' },
    { id: 'calidad', label: 'Calidad Migratoria' },
    { id: 'biometrico', label: 'Biométrico' },
  ];

  const filteredTramites = TRAMITES_LIST.filter(t => {
    const matchesCategory = selectedCategory === 'todos' || t.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.overview.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-150">
      {/* Search Header */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar trámite, pasaporte, prórroga, pagos..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-migra-darkCard border border-slate-200/80 dark:border-migra-darkBorder rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-migra-primary shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-migra-primary text-white dark:bg-sky-500 shadow-xs'
                  : 'bg-white dark:bg-migra-darkCard text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-migra-darkBorder hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Trámites List */}
      <div className="space-y-3">
        {filteredTramites.length === 0 ? (
          <div className="bg-white dark:bg-migra-darkCard p-8 rounded-3xl border border-slate-200/80 dark:border-migra-darkBorder text-center space-y-2">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              No se encontraron trámites con esa búsqueda.
            </p>
            <p className="text-xs text-slate-500">
              Prueba buscando por "Pasaporte", "Prórroga" o "Biométrico".
            </p>
          </div>
        ) : (
          filteredTramites.map(tramite => {
            const checklist = checklists[tramite.id];
            const completedCount = checklist?.completedRequirements?.length || 0;
            const totalCount = tramite.requirements.length;
            const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

            return (
              <div
                key={tramite.id}
                onClick={() => onSelectTramite(tramite)}
                className="bg-white dark:bg-migra-darkCard rounded-3xl p-4 sm:p-5 border border-slate-200/80 dark:border-migra-darkBorder hover:border-migra-primary/40 hover:shadow-md cursor-pointer transition-all active:scale-[0.99] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="secondary">{tramite.badge}</Badge>
                      <Badge variant="primary">{tramite.targetAudience}</Badge>
                    </div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                      {tramite.title}
                    </h3>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {tramite.overview}
                </p>

                {/* Bottom Bar: Fees and Checklist progress */}
                <div className="pt-2.5 border-t border-slate-100 dark:border-migra-darkBorder flex items-center justify-between text-xs">
                  {tramite.pagaloFee ? (
                    <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                      <CreditCard className="w-3.5 h-3.5 text-migra-secondary" />
                      <span className="font-bold">{formatPEN(tramite.pagaloFee.amount)}</span>
                      <span className="text-[10px] text-slate-400">({tramite.pagaloFee.code})</span>
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-400">Sin costo directo</span>
                  )}

                  {completedCount > 0 ? (
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{completedCount}/{totalCount} listos ({percent}%)</span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-400">
                      {totalCount} requisitos
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
