import React, { useState } from 'react';
import { ShieldCheck, Moon, Sun, Bell, Settings, X, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../utils/formatters';

export const Header: React.FC = () => {
  const {
    darkMode,
    toggleDarkMode,
    unreadNotificationsCount,
    notifications,
    markNotificationAsRead,
    setActiveTab
  } = useApp();

  const [showNotificationsModal, setShowNotificationsModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-migra-primary text-white shadow-md border-b border-migra-primary/20 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo / Title */}
          <div
            className="flex items-center gap-2.5 cursor-pointer select-none"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-migra-secondary to-rose-500 flex items-center justify-center shadow-md">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight leading-none text-white">
                Guía Migraciones <span className="text-migra-accent">PE</span>
              </h1>
              <p className="text-[11px] text-slate-300 font-medium">Trámites, Citas & Multas</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-1">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Modo Oscuro"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notifications Button */}
            <button
              onClick={() => {
                triggerHaptic();
                setShowNotificationsModal(true);
              }}
              className="p-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-full transition-colors relative"
              aria-label="Notificaciones"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-migra-secondary rounded-full ring-2 ring-migra-primary" />
              )}
            </button>

            {/* Settings Tab */}
            <button
              onClick={() => setActiveTab('settings')}
              className="p-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Ajustes"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Notifications Modal */}
      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-migra-darkCard rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col shadow-2xl border border-slate-200 dark:border-migra-darkBorder overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-100 dark:border-migra-darkBorder flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-migra-secondary" />
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Notificaciones y Alertas</h3>
              </div>
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3 flex-1">
              {notifications.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-6">No tienes notificaciones pendientes.</p>
              ) : (
                notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationAsRead(notif.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      notif.leido
                        ? 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                        : 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900/50 text-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-xs text-migra-primary dark:text-sky-400">{notif.titulo}</span>
                      {!notif.leido && (
                        <span className="text-[10px] bg-migra-secondary text-white font-bold px-1.5 py-0.5 rounded-full">
                          NUEVO
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed">{notif.mensaje}</p>
                  </div>
                ))
              )}
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-migra-darkBorder text-center">
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="w-full py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-xs rounded-xl text-slate-700 dark:text-slate-300 transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
