import React, { useEffect, useState } from 'react';
import {
  FolderClock,
  Plus,
  Calendar,
  Clock,
  ExternalLink,
  Trash2,
  Copy,
  Check,
  AlertCircle,
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ExpedienteUsuario } from '../../types/sedes';
import { Badge } from '../common/Badge';
import { NewExpedienteModal } from './NewExpedienteModal';
import { formatDate, formatPEN, copyToClipboard, triggerHaptic } from '../../utils/formatters';
import { OFFICIAL_PORTALS } from '../../data/legalData';
import { Tramite } from '../../types/tramites';

interface MisTramitesViewProps {
  initialTramite?: Tramite;
  onInitialTramiteConsumed?: () => void;
}

export const MisTramitesView: React.FC<MisTramitesViewProps> = ({
  initialTramite,
  onInitialTramiteConsumed
}) => {
  const { expedientes, addExpediente, deleteExpediente, updateExpediente, setActiveTab } = useApp();
  const [showNewModal, setShowNewModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialTramite) {
      setShowNewModal(true);
      onInitialTramiteConsumed?.();
    }
  }, [initialTramite, onInitialTramiteConsumed]);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getStatusBadge = (estado: ExpedienteUsuario['estado']) => {
    switch (estado) {
      case 'en_preparacion':
        return <Badge variant="warning">En Preparación</Badge>;
      case 'ingresado_digital':
        return <Badge variant="info">En Evaluación Digital</Badge>;
      case 'cita_pendiente':
        return <Badge variant="accent">Cita Programada</Badge>;
      case 'observado':
        return <Badge variant="secondary">Observado / Subsanar</Badge>;
      case 'aprobado':
        return <Badge variant="success">Aprobado / Emitido</Badge>;
      case 'finalizado':
        return <Badge variant="primary">Finalizado</Badge>;
    }
  };

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-150">
      {/* Header Banner */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs flex items-center justify-between gap-3">
        <div>
          <h2 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
            Mi Carpeta de Trámites
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {expedientes.length === 0
              ? 'Guarda tus expedientes para hacerles seguimiento'
              : `${expedientes.length} expediente(s) registrado(s)`}
          </p>
        </div>

        <button
          onClick={() => {
            triggerHaptic();
            setShowNewModal(true);
          }}
          className="px-3.5 py-2.5 bg-migra-secondary hover:bg-rose-700 active:bg-rose-800 text-white font-bold text-xs rounded-2xl flex items-center gap-1.5 shadow-md shadow-rose-900/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Trámite</span>
        </button>
      </div>

      {/* Expedientes List */}
      <div className="space-y-3">
        {expedientes.length === 0 ? (
          <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-8 border border-slate-200/80 dark:border-migra-darkBorder text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-migra-primary/10 dark:bg-sky-950/60 flex items-center justify-center text-migra-primary dark:text-sky-400">
              <FolderClock className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                Tu carpeta digital está vacía
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Registra tus números de expediente, fechas de cita de pasaporte o vencimiento de residencia para recibir recordatorios.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
              <button
                onClick={() => setShowNewModal(true)}
                className="w-full sm:w-auto px-5 py-2.5 bg-migra-primary hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Registrar un Trámite
              </button>
              <button
                onClick={() => setActiveTab('tramites')}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl"
              >
                Explorar Guías de Trámites
              </button>
            </div>
          </div>
        ) : (
          expedientes.map(exp => (
            <div
              key={exp.id}
              className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-3.5 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    {getStatusBadge(exp.estado)}
                    <span className="text-[10px] text-slate-400">
                      {formatDate(exp.fechaCreacion)}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                    {exp.tramiteTitulo}
                  </h3>
                </div>

                <button
                  onClick={() => deleteExpediente(exp.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  aria-label="Eliminar expediente"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Expediente and Code */}
              {(exp.numeroExpediente || exp.codigoVerificacion) && (
                <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs">
                  {exp.numeroExpediente && (
                    <div>
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">
                        Expediente:
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          {exp.numeroExpediente}
                        </span>
                        <button
                          onClick={() => handleCopy(exp.id + '_num', exp.numeroExpediente!)}
                          className="text-slate-400 hover:text-slate-600"
                        >
                          {copiedId === exp.id + '_num' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {exp.codigoVerificacion && (
                    <div>
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">
                        Cód. Verificación:
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          {exp.codigoVerificacion}
                        </span>
                        <button
                          onClick={() => handleCopy(exp.id + '_cod', exp.codigoVerificacion!)}
                          className="text-slate-400 hover:text-slate-600"
                        >
                          {copiedId === exp.id + '_cod' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Important Dates / Alerts */}
              <div className="space-y-2 text-xs">
                {exp.fechaCita && (
                  <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 bg-amber-500/10 p-2.5 rounded-xl font-medium">
                    <Calendar className="w-4 h-4 shrink-0 text-amber-600" />
                    <span>Cita Programada: <strong>{formatDate(exp.fechaCita)}</strong></span>
                  </div>
                )}

                {exp.fechaVencimientoResidencia && (
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 bg-rose-500/10 p-2.5 rounded-xl font-medium">
                    <Clock className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>Vencimiento Residencia: <strong>{formatDate(exp.fechaVencimientoResidencia)}</strong></span>
                  </div>
                )}

                {exp.comprobantePagoNumero && (
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 text-[11px] px-1">
                    <span>Recibo Págalo.pe: #{exp.comprobantePagoNumero}</span>
                    {exp.montoPagado && <span className="font-bold">{formatPEN(exp.montoPagado)}</span>}
                  </div>
                )}

                {exp.notas && (
                  <p className="text-[11px] text-slate-500 italic bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl">
                    "{exp.notas}"
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-100 dark:border-migra-darkBorder flex gap-2">
                <a
                  href={OFFICIAL_PORTALS.CONSULTA_ESTADO_TRAMITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-migra-primary hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Consultar en Agencia Digital</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      <NewExpedienteModal
        isOpen={showNewModal}
        onClose={() => setShowNewModal(false)}
        onSave={addExpediente}
      />
    </div>
  );
};
