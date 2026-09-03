import React from 'react';
import { useApp } from '../../context/AppContext';
import { FraccionamientoSimulator } from './FraccionamientoSimulator';
import { SolvenciaSimulator } from './SolvenciaSimulator';
import { Calculator, FileSpreadsheet } from 'lucide-react';
import { triggerHaptic } from '../../utils/formatters';

export const SimuladoresView: React.FC = () => {
  const { activeSimulatorTab, setActiveSimulatorTab } = useApp();

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-150">
      {/* Tab Switcher */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/80 dark:bg-slate-900/60 rounded-2xl">
        <button
          onClick={() => {
            triggerHaptic();
            setActiveSimulatorTab('fraccionamiento');
          }}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
            activeSimulatorTab === 'fraccionamiento'
              ? 'bg-white dark:bg-migra-darkCard text-migra-primary dark:text-sky-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4 text-migra-secondary" />
          <span>Multas & Cuotas</span>
        </button>

        <button
          onClick={() => {
            triggerHaptic();
            setActiveSimulatorTab('solvencia');
          }}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
            activeSimulatorTab === 'solvencia'
              ? 'bg-white dark:bg-migra-darkCard text-migra-primary dark:text-sky-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>Solvencia & RUC</span>
        </button>
      </div>

      {/* Render active tool */}
      {activeSimulatorTab === 'fraccionamiento' ? (
        <FraccionamientoSimulator />
      ) : (
        <SolvenciaSimulator />
      )}
    </div>
  );
};
