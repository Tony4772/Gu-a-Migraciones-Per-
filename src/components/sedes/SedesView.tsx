import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Search, ExternalLink, Shield } from 'lucide-react';
import { SEDES_LIST } from '../../data/sedesData';
import { SedeMigraciones } from '../../types/sedes';
import { Badge } from '../common/Badge';

export const SedesView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('Todos');

  const departments = ['Todos', ...Array.from(new Set(SEDES_LIST.map(s => s.departamento)))];

  const filteredSedes = SEDES_LIST.filter(s => {
    const matchesDept = selectedDept === 'Todos' || s.departamento === selectedDept;
    const matchesSearch =
      searchQuery.trim() === '' ||
      s.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.distrito.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.direccion.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.servicios.some(srv => srv.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-150">
      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar por sede, distrito o servicio (ej: Pasaportes, Breña)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-migra-darkCard border border-slate-200/80 dark:border-migra-darkBorder rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-migra-primary shadow-xs"
          />
        </div>

        {/* Department filter pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedDept === dept
                  ? 'bg-migra-primary text-white dark:bg-sky-500 shadow-xs'
                  : 'bg-white dark:bg-migra-darkCard text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-migra-darkBorder hover:bg-slate-100'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Sedes Cards */}
      <div className="space-y-3">
        {filteredSedes.length === 0 ? (
          <div className="bg-white dark:bg-migra-darkCard p-8 rounded-3xl border border-slate-200/80 dark:border-migra-darkBorder text-center space-y-2">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              No se encontraron sedes con esa búsqueda.
            </p>
          </div>
        ) : (
          filteredSedes.map(sede => (
            <div
              key={sede.id}
              className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-3 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="primary">{sede.tipo}</Badge>
                    <span className="text-[11px] font-bold text-migra-secondary">
                      {sede.departamento}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                    {sede.nombre}
                  </h3>
                </div>
              </div>

              {/* Info grid */}
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{sede.direccion} ({sede.distrito})</span>
                </div>

                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{sede.horario}</span>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <a
                    href={`tel:${sede.telefono.replace(/[^\d+]/g, '')}`}
                    className="hover:underline font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {sede.telefono}
                  </a>
                </div>
              </div>

              {/* Services Tags */}
              <div className="pt-2 border-t border-slate-100 dark:border-migra-darkBorder flex flex-wrap gap-1.5">
                {sede.servicios.map((srv, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium px-2 py-0.5 rounded-md"
                  >
                    {srv}
                  </span>
                ))}
              </div>

              {/* Navigation Actions */}
              <div className="pt-2 flex gap-2">
                <a
                  href={sede.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-500" />
                  <span>Google Maps</span>
                </a>

                <a
                  href={sede.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-sky-500" />
                  <span>Waze</span>
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
