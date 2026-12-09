import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { UserChecklistState } from '../types/tramites';
import { ExpedienteUsuario, AppNotification } from '../types/sedes';
import { FraccionamientoSimulationResult } from '../types/fraccionamiento';
import { triggerHaptic } from '../utils/formatters';
import { notificationsService, reminderIdFor } from '../utils/notifications';

export type NavTab = 'home' | 'tramites' | 'simuladores' | 'sedes' | 'mis-tramites' | 'settings';

interface AppContextType {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  selectedTramiteId: string | null;
  setSelectedTramiteId: (id: string | null) => void;
  activeSimulatorTab: 'fraccionamiento' | 'solvencia';
  setActiveSimulatorTab: (tab: 'fraccionamiento' | 'solvencia') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  focusTramitesSearch: boolean;
  setFocusTramitesSearch: (value: boolean) => void;
  
  // Expedientes
  expedientes: ExpedienteUsuario[];
  addExpediente: (exp: Omit<ExpedienteUsuario, 'id' | 'fechaCreacion'>) => void;
  updateExpediente: (id: string, updates: Partial<ExpedienteUsuario>) => void;
  deleteExpediente: (id: string) => void;
  clearUserData: () => Promise<void>;
  
  // Checklists
  checklists: Record<string, UserChecklistState>;
  toggleRequirement: (tramiteId: string, reqId: string) => void;
  toggleStep: (tramiteId: string, stepNumber: number) => void;
  setTramiteNotes: (tramiteId: string, notes: string) => void;
  resetChecklist: (tramiteId: string) => void;
  
  // Saved Simulations
  savedSimulations: FraccionamientoSimulationResult[];
  saveSimulation: (sim: FraccionamientoSimulationResult) => void;
  
  // Notifications
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  unreadNotificationsCount: number;
  
  // App Config
  darkMode: boolean;
  toggleDarkMode: () => void;
  disclaimerDismissed: boolean;
  setDisclaimerDismissed: (d: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  EXPEDIENTES: 'migra_expedientes_v1',
  CHECKLISTS: 'migra_checklists_v1',
  SIMULATIONS: 'migra_simulations_v1',
  NOTIFICATIONS: 'migra_notifications_v1',
  DARK_MODE: 'migra_darkmode_v1',
  DISCLAIMER: 'migra_disclaimer_v1'
};

const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    titulo: 'Vigencia de Tasas TUPA 2026',
    mensaje: 'Los pagos en Págalo.pe para pasaportes y prórrogas de residencia tienen vigencia extendida. Consérvalos en tu carpeta digital.',
    fecha: new Date().toISOString(),
    tipo: 'informativo',
    leido: false
  },
  {
    id: 'notif-2',
    titulo: 'Simulador de Fraccionamiento Activo',
    mensaje: 'Calcula la cuota inicial (5% mínimo) y un cronograma de hasta 36 cuotas, sin intereses.',
    fecha: new Date().toISOString(),
    tipo: 'alerta',
    leido: false
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<NavTab>('home');
  const [selectedTramiteId, setSelectedTramiteId] = useState<string | null>(null);
  const [activeSimulatorTab, setActiveSimulatorTab] = useState<'fraccionamiento' | 'solvencia'>('fraccionamiento');
  const [searchQuery, setSearchQuery] = useState('');
  const [focusTramitesSearch, setFocusTramitesSearch] = useState(false);
  
  const [expedientes, setExpedientes] = useState<ExpedienteUsuario[]>([]);
  const [checklists, setChecklists] = useState<Record<string, UserChecklistState>>({});
  const [savedSimulations, setSavedSimulations] = useState<FraccionamientoSimulationResult[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [disclaimerDismissed, setDisclaimerDismissedState] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    async function loadData() {
      const storedExp = await storage.get<ExpedienteUsuario[]>(STORAGE_KEYS.EXPEDIENTES, []);
      const storedChecklists = await storage.get<Record<string, UserChecklistState>>(STORAGE_KEYS.CHECKLISTS, {});
      const storedSims = await storage.get<FraccionamientoSimulationResult[]>(STORAGE_KEYS.SIMULATIONS, []);
      const storedNotifs = await storage.get<AppNotification[]>(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS);
      const storedDark = await storage.get<boolean>(STORAGE_KEYS.DARK_MODE, false);
      const storedDisc = await storage.get<boolean>(STORAGE_KEYS.DISCLAIMER, false);

      setExpedientes(storedExp);
      setChecklists(storedChecklists);
      setSavedSimulations(storedSims);
      setNotifications(storedNotifs);
      setDarkMode(storedDark);
      setDisclaimerDismissedState(storedDisc);
      setLoaded(true);

      if (storedDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
    loadData();
  }, []);

  const setActiveTab = (tab: NavTab) => {
    triggerHaptic();
    if (tab !== 'tramites') {
      setSelectedTramiteId(null);
    }
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    storage.set(STORAGE_KEYS.DARK_MODE, next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const setDisclaimerDismissed = (val: boolean) => {
    setDisclaimerDismissedState(val);
    storage.set(STORAGE_KEYS.DISCLAIMER, val);
  };

  const scheduleExpedienteReminder = (exp: ExpedienteUsuario) => {
    const notificationId = reminderIdFor(exp.id);
    if (!exp.recordatorioActivo) {
      void notificationsService.cancelReminder(notificationId);
      return;
    }
    const reminderDate = [exp.fechaCita, exp.fechaVencimientoResidencia]
      .filter((date): date is string => Boolean(date))
      .map(date => new Date(`${date}T09:00:00`))
      .filter(date => date.getTime() > Date.now())
      .sort((a, b) => a.getTime() - b.getTime())[0];
    if (!reminderDate) {
      void notificationsService.cancelReminder(notificationId);
      return;
    }
    void notificationsService.scheduleReminder(
      notificationId,
      `Recordatorio: ${exp.tramiteTitulo}`,
      'Revisa la fecha registrada en Mi Carpeta.',
      reminderDate
    );
  };

  // Expedientes handlers
  const addExpediente = (exp: Omit<ExpedienteUsuario, 'id' | 'fechaCreacion'>) => {
    const newExp: ExpedienteUsuario = {
      ...exp,
      id: 'exp_' + Date.now(),
      fechaCreacion: new Date().toISOString()
    };
    const updated = [newExp, ...expedientes];
    setExpedientes(updated);
    storage.set(STORAGE_KEYS.EXPEDIENTES, updated);
    scheduleExpedienteReminder(newExp);
    triggerHaptic();
  };

  const updateExpediente = (id: string, updates: Partial<ExpedienteUsuario>) => {
    const updated = expedientes.map(e => {
      if (e.id !== id) return e;
      const next = { ...e, ...updates };
      scheduleExpedienteReminder(next);
      return next;
    });
    setExpedientes(updated);
    storage.set(STORAGE_KEYS.EXPEDIENTES, updated);
  };

  const deleteExpediente = (id: string) => {
    void notificationsService.cancelReminder(reminderIdFor(id));
    const updated = expedientes.filter(e => e.id !== id);
    setExpedientes(updated);
    storage.set(STORAGE_KEYS.EXPEDIENTES, updated);
    triggerHaptic();
  };

  const clearUserData = async () => {
    await notificationsService.cancelAll();
    await storage.clear(Object.values(STORAGE_KEYS));
    setExpedientes([]);
    setChecklists({});
    setSavedSimulations([]);
    setNotifications([]);
    setDarkMode(false);
    setDisclaimerDismissedState(false);
    document.documentElement.classList.remove('dark');
  };

  // Checklists handlers
  const toggleRequirement = (tramiteId: string, reqId: string) => {
    triggerHaptic();
    setChecklists(prev => {
      const current = prev[tramiteId] || {
        tramiteId,
        completedRequirements: [],
        completedSteps: [],
        userNotes: '',
        updatedAt: new Date().toISOString()
      };
      const exists = current.completedRequirements.includes(reqId);
      const newReqs = exists
        ? current.completedRequirements.filter(r => r !== reqId)
        : [...current.completedRequirements, reqId];

      const updated = {
        ...prev,
        [tramiteId]: {
          ...current,
          completedRequirements: newReqs,
          updatedAt: new Date().toISOString()
        }
      };
      storage.set(STORAGE_KEYS.CHECKLISTS, updated);
      return updated;
    });
  };

  const toggleStep = (tramiteId: string, stepNumber: number) => {
    triggerHaptic();
    setChecklists(prev => {
      const current = prev[tramiteId] || {
        tramiteId,
        completedRequirements: [],
        completedSteps: [],
        userNotes: '',
        updatedAt: new Date().toISOString()
      };
      const exists = current.completedSteps.includes(stepNumber);
      const newSteps = exists
        ? current.completedSteps.filter(s => s !== stepNumber)
        : [...current.completedSteps, stepNumber];

      const updated = {
        ...prev,
        [tramiteId]: {
          ...current,
          completedSteps: newSteps,
          updatedAt: new Date().toISOString()
        }
      };
      storage.set(STORAGE_KEYS.CHECKLISTS, updated);
      return updated;
    });
  };

  const setTramiteNotes = (tramiteId: string, notes: string) => {
    setChecklists(prev => {
      const current = prev[tramiteId] || {
        tramiteId,
        completedRequirements: [],
        completedSteps: [],
        userNotes: '',
        updatedAt: new Date().toISOString()
      };
      const updated = {
        ...prev,
        [tramiteId]: {
          ...current,
          userNotes: notes,
          updatedAt: new Date().toISOString()
        }
      };
      storage.set(STORAGE_KEYS.CHECKLISTS, updated);
      return updated;
    });
  };

  const resetChecklist = (tramiteId: string) => {
    triggerHaptic();
    setChecklists(prev => {
      const updated = { ...prev };
      delete updated[tramiteId];
      storage.set(STORAGE_KEYS.CHECKLISTS, updated);
      return updated;
    });
  };

  const saveSimulation = (sim: FraccionamientoSimulationResult) => {
    triggerHaptic();
    const updated = [sim, ...savedSimulations.slice(0, 9)];
    setSavedSimulations(updated);
    storage.set(STORAGE_KEYS.SIMULATIONS, updated);
  };

  const markNotificationAsRead = (id: string) => {
    const updated = notifications.map(n => (n.id === id ? { ...n, leido: true } : n));
    setNotifications(updated);
    storage.set(STORAGE_KEYS.NOTIFICATIONS, updated);
  };

  const unreadNotificationsCount = notifications.filter(n => !n.leido).length;

  if (!loaded) return null;

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedTramiteId,
        setSelectedTramiteId,
        activeSimulatorTab,
        setActiveSimulatorTab,
        searchQuery,
        setSearchQuery,
        focusTramitesSearch,
        setFocusTramitesSearch,
        expedientes,
        addExpediente,
        updateExpediente,
        deleteExpediente,
        clearUserData,
        checklists,
        toggleRequirement,
        toggleStep,
        setTramiteNotes,
        resetChecklist,
        savedSimulations,
        saveSimulation,
        notifications,
        markNotificationAsRead,
        unreadNotificationsCount,
        darkMode,
        toggleDarkMode,
        disclaimerDismissed,
        setDisclaimerDismissed
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
