import React from 'react';
import {
  FileText,
  Calculator,
  MapPin,
  FolderClock,
  Sparkles,
  Search,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  AlertCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TRAMITES_LIST } from '../../data/tramitesData';
import { FAQ_LIST } from '../../data/faqData';
import { OFFICIAL_PORTALS } from '../../data/legalData';
import { Badge } from '../common/Badge';
import { Tramite } from '../../types/tramites';
import { triggerHaptic } from '../../utils/formatters';

interface HomeViewProps {
  onSelectTramite: (tramite: Tramite) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectTramite }) => {
  const { setActiveTab, setActiveSimulatorTab, expedientes, checklists, setFocusTramitesSearch } = useApp();

  const handleQuickAction = (action: () => void) => {
    triggerHaptic();
    action();
  };

  return (
    <div className="space-y-5 pb-20 animate-in fade-in duration-150">
      {/* Hero Welcome Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-migra-primary via-slate-900 to-migra-primary text-white rounded-3xl p-5 sm:p-6 shadow-xl border border-white/10">
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-migra-accent">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guía Digital Migraciones Perú</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black leading-tight tracking-tight">
            Todo para tus trámites, citas y multas en un solo lugar
          </h2>

          <p className="text-xs text-slate-300 max-w-md leading-relaxed">
            Checklists de requisitos oficiales, simulador de fraccionamiento de multas y directorio de sedes a nivel nacional.
          </p>

          {/* Quick Search Shortcut */}
          <button
            type="button"
            onClick={() => handleQuickAction(() => {
              setFocusTramitesSearch(true);
              setActiveTab('tramites');
            })}
            className="mt-2 w-full flex items-center gap-2 bg-white/10 hover:bg-white/15 p-2.5 rounded-2xl cursor-pointer border border-white/10 transition-colors text-left"
          >
            <Search className="w-4 h-4 text-slate-300" />
            <span className="text-xs text-slate-300 font-medium">
              Buscar trámites, tasas o requisitos...
            </span>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto" />
          </button>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-migra-secondary/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-44 h-44 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          onClick={() =>
            handleQuickAction(() => {
              setActiveSimulatorTab('fraccionamiento');
              setActiveTab('simuladores');
            })
          }
          className="p-3.5 bg-white dark:bg-migra-darkCard rounded-2xl border border-slate-200/80 dark:border-migra-darkBorder hover:border-migra-secondary/40 text-left shadow-xs hover:shadow-md transition-all group active:scale-[0.98]"
        >
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <Calculator className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xs text-slate-900 dark:text-white block leading-tight">
            Simulador de Multas
          </span>
          <span className="text-xs text-slate-400 mt-0.5 block">Cuota inicial desde 5%</span>
        </button>

        <button
          onClick={() => handleQuickAction(() => setActiveTab('tramites'))}
          className="p-3.5 bg-white dark:bg-migra-darkCard rounded-2xl border border-slate-200/80 dark:border-migra-darkBorder hover:border-migra-primary/40 text-left shadow-xs hover:shadow-md transition-all group active:scale-[0.98]"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xs text-slate-900 dark:text-white block leading-tight">
            Checklists de Trámites
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Pasaporte, Prórrogas</span>
        </button>

        <button
          onClick={() =>
            handleQuickAction(() => {
              setActiveSimulatorTab('solvencia');
              setActiveTab('simuladores');
            })
          }
          className="p-3.5 bg-white dark:bg-migra-darkCard rounded-2xl border border-slate-200/80 dark:border-migra-darkBorder hover:border-emerald-500/40 text-left shadow-xs hover:shadow-md transition-all group active:scale-[0.98]"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xs text-slate-900 dark:text-white block leading-tight">
            Solvencia & RUC
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">4ta y 5ta Categoría</span>
        </button>

        <button
          onClick={() => handleQuickAction(() => setActiveTab('sedes'))}
          className="p-3.5 bg-white dark:bg-migra-darkCard rounded-2xl border border-slate-200/80 dark:border-migra-darkBorder hover:border-amber-500/40 text-left shadow-xs hover:shadow-md transition-all group active:scale-[0.98]"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <MapPin className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xs text-slate-900 dark:text-white block leading-tight">
            Sedes y Citas
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Breña, MAC, Regiones</span>
        </button>
      </div>

      {/* Expedientes Active Widget (if user has any saved) */}
      {expedientes.length > 0 && (
        <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderClock className="w-4 h-4 text-migra-secondary" />
              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                Tus Trámites en Seguimiento ({expedientes.length})
              </h3>
            </div>
            <button
              onClick={() => setActiveTab('mis-tramites')}
              className="text-xs font-bold text-migra-secondary hover:underline inline-flex items-center gap-0.5"
            >
              <span>Ver todos</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {expedientes.slice(0, 2).map(exp => (
              <div
                key={exp.id}
                onClick={() => setActiveTab('mis-tramites')}
                className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between cursor-pointer hover:border-slate-300"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                    {exp.tramiteTitulo}
                  </h4>
                  {exp.numeroExpediente && (
                    <span className="text-[10px] font-mono text-slate-500">
                      Exp: {exp.numeroExpediente}
                    </span>
                  )}
                </div>
                <Badge variant="primary" size="sm">
                  {exp.estado.replace('_', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Procedures Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
            Trámites Principales
          </h3>
          <button
            onClick={() => setActiveTab('tramites')}
            className="text-xs font-bold text-migra-secondary hover:underline inline-flex items-center gap-0.5"
          >
            <span>Ver todos ({TRAMITES_LIST.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {TRAMITES_LIST.slice(0, 3).map(tramite => {
            const checklist = checklists[tramite.id];
            const completedCount = checklist?.completedRequirements?.length || 0;
            const totalCount = tramite.requirements.length;

            return (
              <div
                key={tramite.id}
                onClick={() => onSelectTramite(tramite)}
                className="bg-white dark:bg-migra-darkCard rounded-3xl p-4 border border-slate-200/80 dark:border-migra-darkBorder hover:border-migra-primary/30 hover:shadow-md cursor-pointer transition-all active:scale-[0.99] flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary" size="sm">{tramite.badge}</Badge>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {tramite.targetAudience}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {tramite.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">
                    {tramite.overview}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Official Portals Direct Links */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-3">
        <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
          <CreditCard className="w-4 h-4 text-migra-secondary" />
          Portales y Pagos Oficiales del Estado
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <a
            href={OFFICIAL_PORTALS.AGENCIA_DIGITAL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between transition-colors"
          >
            <span>Agencia Digital Migraciones</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          <a
            href={OFFICIAL_PORTALS.PAGALO_PE}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between transition-colors"
          >
            <span>Págalo.pe (Gob.pe / BN)</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          <a
            href={OFFICIAL_PORTALS.CITAS_EN_LINEA}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between transition-colors"
          >
            <span>Citas Pasaporte en Línea</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          <a
            href={OFFICIAL_PORTALS.SUNAT_CLAVE_SOL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between transition-colors"
          >
            <span>Consulta RUC SUNAT</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      </div>

      {/* FAQs Snippet */}
      <div className="space-y-2.5">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5 px-1">
          <HelpCircle className="w-4 h-4 text-migra-primary dark:text-sky-400" />
          Preguntas Frecuentes
        </h3>

        {FAQ_LIST.slice(0, 2).map(faq => (
          <div
            key={faq.id}
            className="bg-white dark:bg-migra-darkCard rounded-2xl p-4 border border-slate-200/80 dark:border-migra-darkBorder space-y-1"
          >
            <h4 className="font-bold text-xs text-slate-900 dark:text-white">
              {faq.question}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
