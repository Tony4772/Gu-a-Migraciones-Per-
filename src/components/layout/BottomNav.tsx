import React from 'react';
import { Home, FileText, Calculator, MapPin, FolderClock } from 'lucide-react';
import { useApp, NavTab } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, expedientes } = useApp();

  const navItems: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'tramites', label: 'Trámites', icon: FileText },
    { id: 'simuladores', label: 'Simuladores', icon: Calculator },
    { id: 'sedes', label: 'Sedes', icon: MapPin },
    { id: 'mis-tramites', label: 'Mis Trámites', icon: FolderClock },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-migra-darkCard/95 backdrop-blur-lg border-t border-slate-200 dark:border-migra-darkBorder py-1.5 px-2 select-none shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-11 py-2 px-2.5 rounded-xl transition-all relative ${
                isActive
                  ? 'text-migra-secondary dark:text-rose-400 font-bold scale-105'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.id === 'mis-tramites' && expedientes.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-migra-secondary text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {expedientes.length}
                  </span>
                )}
              </div>
              <span className="text-xs mt-0.5 tracking-tight">{item.label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 bg-migra-secondary dark:bg-rose-400 rounded-full mt-0.5 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
