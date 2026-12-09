import React, { useEffect } from 'react';
import { App as CapApp } from '@capacitor/app';
import { useApp } from './context/AppContext';
import { closeTopModal } from './components/common/Modal';
import { Header } from './components/layout/Header';
import { DisclaimerBanner } from './components/layout/DisclaimerBanner';
import { BottomNav } from './components/layout/BottomNav';
import { HomeView } from './components/home/HomeView';
import { TramitesListView } from './components/tramites/TramitesListView';
import { TramiteDetailView } from './components/tramites/TramiteDetailView';
import { SimuladoresView } from './components/simuladores/SimuladoresView';
import { SedesView } from './components/sedes/SedesView';
import { MisTramitesView } from './components/mis-tramites/MisTramitesView';
import { SettingsView } from './components/settings/SettingsView';
import { TRAMITES_LIST } from './data/tramitesData';
import { Tramite } from './types/tramites';

export const AppContent: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    selectedTramiteId,
    setSelectedTramiteId
  } = useApp();
  const [newExpedienteTramite, setNewExpedienteTramite] = React.useState<Tramite | undefined>();

  const currentSelectedTramite = selectedTramiteId
    ? TRAMITES_LIST.find(t => t.id === selectedTramiteId)
    : null;

  const handleSelectTramite = (tramite: Tramite) => {
    setSelectedTramiteId(tramite.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromDetail = () => {
    setSelectedTramiteId(null);
  };

  useEffect(() => {
    const listener = CapApp.addListener('backButton', () => {
      if (closeTopModal()) return;
      if (selectedTramiteId) {
        setSelectedTramiteId(null);
        return;
      }
      if (activeTab !== 'home') {
        setActiveTab('home');
        return;
      }
      void CapApp.exitApp();
    });
    return () => {
      void listener.then(handle => handle.remove());
    };
  }, [activeTab, selectedTramiteId, setActiveTab, setSelectedTramiteId]);

  return (
    <div className="min-h-screen bg-migra-surface dark:bg-migra-darkBg text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Header />
      <DisclaimerBanner />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-4 sm:py-6">
        {/* If a trámite detail is open */}
        {currentSelectedTramite && activeTab === 'tramites' ? (
          <TramiteDetailView
            tramite={currentSelectedTramite}
            onBack={handleBackFromDetail}
            onOpenNewExpediente={() => {
              setNewExpedienteTramite(currentSelectedTramite || undefined);
              setActiveTab('mis-tramites');
              setSelectedTramiteId(null);
            }}
          />
        ) : (
          <>
            {activeTab === 'home' && <HomeView onSelectTramite={handleSelectTramite} />}
            {activeTab === 'tramites' && <TramitesListView onSelectTramite={handleSelectTramite} />}
            {activeTab === 'simuladores' && <SimuladoresView />}
            {activeTab === 'sedes' && <SedesView />}
            {activeTab === 'mis-tramites' && (
              <MisTramitesView
                initialTramite={newExpedienteTramite}
                onInitialTramiteConsumed={() => setNewExpedienteTramite(undefined)}
              />
            )}
            {activeTab === 'settings' && <SettingsView />}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default function App() {
  return <AppContent />;
}
