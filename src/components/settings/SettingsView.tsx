import React, { useState } from 'react';
import {
  Moon,
  Sun,
  ShieldCheck,
  Share2,
  Trash2,
  Info,
  ExternalLink,
  Lock,
  Smartphone,
  CheckCircle,
  Heart
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { APP_INFO } from '../../data/appInfo';
import { PrivacyPolicyModal } from './PrivacyPolicyModal';
import { shareContent, triggerHaptic } from '../../utils/formatters';
import { OFFICIAL_PORTALS } from '../../data/legalData';

export const SettingsView: React.FC = () => {
  const { darkMode, toggleDarkMode, clearUserData } = useApp();
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearedFeedback, setClearedFeedback] = useState(false);

  const handleShareApp = () => {
    shareContent(
      'Guía Migraciones Perú - App Móvil',
      'Descarga la app con checklists oficiales de trámites, simulador de fraccionamiento de multas y directorio de sedes de Migraciones Perú.'
    );
  };

  const handleClearAllData = async () => {
    await clearUserData();
    setClearedFeedback(true);
    setShowClearConfirm(false);
    setTimeout(() => {
      window.location.reload();
    }, 1200);
  };

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-150">
      {/* App Info Card */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs text-center space-y-2">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-migra-primary to-migra-secondary flex items-center justify-center text-white shadow-md">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h3 className="font-black text-lg text-slate-900 dark:text-white">
          Guía Migraciones Perú
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Versión {APP_INFO.versionName} (Build {APP_INFO.versionCode})
        </p>
        <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold rounded-full">
          Base de Datos TUPA 2026 Actualizada
        </span>
      </div>

      {/* Preferences Section */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-4 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-1">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 px-3 py-2">
          Preferencias
        </h4>

        {/* Dark Mode */}
        <div
          onClick={toggleDarkMode}
          className="p-3 rounded-2xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200">
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </div>
            <div>
              <span className="font-bold text-xs text-slate-900 dark:text-white block">
                Modo Oscuro
              </span>
              <span className="text-[11px] text-slate-500">
                {darkMode ? 'Activado' : 'Desactivado'}
              </span>
            </div>
          </div>
          <div
            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
              darkMode ? 'bg-migra-primary' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                darkMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </div>
        </div>

        {/* Share */}
        <div
          onClick={handleShareApp}
          className="p-3 rounded-2xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200">
              <Share2 className="w-4 h-4 text-blue-500" />
            </div>
            <div>
              <span className="font-bold text-xs text-slate-900 dark:text-white block">
                Recomendar la App
              </span>
              <span className="text-[11px] text-slate-500">
                Comparte con amigos o familiares
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Compliance Section */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-4 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-1">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 px-3 py-2">
          Cumplimiento Legal y Privacidad
        </h4>

        {/* Privacy Policy */}
        <div
          onClick={() => setShowPrivacyModal(true)}
          className="p-3 rounded-2xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200">
              <Lock className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <span className="font-bold text-xs text-slate-900 dark:text-white block">
                Política de Privacidad
              </span>
              <span className="text-[11px] text-slate-500">
                Almacenamiento 100% local en tu teléfono
              </span>
            </div>
          </div>
        </div>

        {/* Official Portal */}
        <a
          href={OFFICIAL_PORTALS.MIGRACIONES_WEB}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-2xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200">
              <ExternalLink className="w-4 h-4 text-slate-500" />
            </div>
            <div>
              <span className="font-bold text-xs text-slate-900 dark:text-white block">
                Portal Oficial del Estado Peruano
              </span>
              <span className="text-[11px] text-slate-500">
                www.gob.pe/migraciones
              </span>
            </div>
          </div>
        </a>

        {/* Clear Data */}
        <div
          onClick={() => setShowClearConfirm(true)}
          className="p-3 rounded-2xl flex items-center justify-between hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-500/10 rounded-xl text-rose-600">
              <Trash2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-xs text-rose-600 block">
                Borrar datos guardados de la app
              </span>
              <span className="text-[11px] text-slate-500">
                Elimina expedientes y checklists locales
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Titularidad y Derechos de Autor */}
      <div className="bg-gradient-to-br from-migra-primary/5 via-white to-amber-500/5 dark:from-slate-900/60 dark:to-slate-800/40 rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-2.5">
        <div className="flex items-center gap-2 text-migra-primary dark:text-sky-400">
          <ShieldCheck className="w-5 h-5 text-migra-secondary" />
          <h4 className="font-extrabold text-xs uppercase tracking-wider">
            Titularidad y Propiedad Intelectual
          </h4>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong>Guía Migraciones Perú</strong> es una obra de autoría, creación y propiedad intelectual exclusiva de <strong>EBYZOM E.I.R.L.</strong> Todos los derechos de diseño, desarrollo, algoritmos y compilación de guías se encuentran debidamente protegidos.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-800">
          <span>Titular Legal: <strong>EBYZOM E.I.R.L.</strong></span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
            Creador y Dueño Oficial
          </span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-xs text-slate-500 dark:text-slate-400 space-y-1 pt-3 pb-4">
        <p className="font-bold text-slate-800 dark:text-slate-200 text-xs">
          © 2026 EBYZOM E.I.R.L. Todos los derechos reservados.
        </p>
        <p className="text-[11px]">
          Creador y titular de la aplicación Guía Migraciones Perú.
        </p>
        <p className="text-[10px] text-slate-400">
          ID de paquete: <code>{APP_INFO.packageId}</code>
        </p>
      </div>

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 max-w-sm w-full space-y-4 border border-slate-200 dark:border-migra-darkBorder">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h4 className="font-black text-slate-900 dark:text-white text-base">
                ¿Borrar todos los datos?
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Se eliminarán tus expedientes guardados, notas y estados de checklist en este dispositivo.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
              >
                Cancelar
              </button>
              <button
                onClick={handleClearAllData}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl"
              >
                Sí, Borrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
