import React from 'react';
import { Info, X, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OFFICIAL_PORTALS } from '../../data/legalData';

export const DisclaimerBanner: React.FC = () => {
  const { disclaimerDismissed, setDisclaimerDismissed } = useApp();

  if (disclaimerDismissed) return null;

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-900 dark:text-amber-200 px-4 py-2.5 text-xs">
      <div className="max-w-4xl mx-auto flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-semibold">Aviso Oficial de Transparencia:</span> Esta es una aplicación informativa y de asistencia ciudadana independiente. No representamos ni reemplazamos a la Superintendencia Nacional de Migraciones. Todos los trámites oficiales se realizan en{' '}
            <a
              href={OFFICIAL_PORTALS.MIGRACIONES_WEB}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline inline-flex items-center gap-0.5 hover:text-amber-700 dark:hover:text-amber-300"
            >
              gob.pe/migraciones
              <ExternalLink className="w-3 h-3" />
            </a>.
          </div>
        </div>
        <button
          onClick={() => setDisclaimerDismissed(true)}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 -mr-1"
          aria-label="Cerrar aviso"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
