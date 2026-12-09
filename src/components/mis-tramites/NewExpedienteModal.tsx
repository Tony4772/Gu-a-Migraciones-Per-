import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { TRAMITES_LIST } from '../../data/tramitesData';
import { ExpedienteUsuario } from '../../types/sedes';
import { Tramite } from '../../types/tramites';

interface NewExpedienteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (exp: Omit<ExpedienteUsuario, 'id' | 'fechaCreacion'>) => void;
  initialTramite?: Tramite;
  editing?: ExpedienteUsuario | null;
}

export const NewExpedienteModal: React.FC<NewExpedienteModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialTramite,
  editing
}) => {
  const [tramiteId, setTramiteId] = useState(initialTramite?.id || TRAMITES_LIST[0].id);
  const [numeroExpediente, setNumeroExpediente] = useState('');
  const [codigoVerificacion, setCodigoVerificacion] = useState('');
  const [fechaCita, setFechaCita] = useState('');
  const [fechaVencimientoResidencia, setFechaVencimientoResidencia] = useState('');
  const [estado, setEstado] = useState<ExpedienteUsuario['estado']>('en_preparacion');
  const [comprobantePagoNumero, setComprobantePagoNumero] = useState('');
  const [montoPagado, setMontoPagado] = useState<string>('');
  const [notas, setNotas] = useState('');
  const [recordatorioActivo, setRecordatorioActivo] = useState(true);
  const [error, setError] = useState('');

  const selectedTramiteObj = TRAMITES_LIST.find(t => t.id === tramiteId) || TRAMITES_LIST[0];

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editing) {
      setTramiteId(editing.tramiteId);
      setNumeroExpediente(editing.numeroExpediente ?? '');
      setCodigoVerificacion(editing.codigoVerificacion ?? '');
      setFechaCita(editing.fechaCita ?? '');
      setFechaVencimientoResidencia(editing.fechaVencimientoResidencia ?? '');
      setEstado(editing.estado);
      setComprobantePagoNumero(editing.comprobantePagoNumero ?? '');
      setMontoPagado(editing.montoPagado !== undefined ? String(editing.montoPagado) : '');
      setNotas(editing.notas);
      setRecordatorioActivo(editing.recordatorioActivo);
      return;
    }
    setTramiteId(initialTramite?.id || TRAMITES_LIST[0].id);
    setNumeroExpediente('');
    setCodigoVerificacion('');
    setFechaCita('');
    setFechaVencimientoResidencia('');
    setEstado('en_preparacion');
    setComprobantePagoNumero('');
    setMontoPagado('');
    setNotas('');
    setRecordatorioActivo(true);
  }, [isOpen, editing, initialTramite]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const monto = montoPagado ? Number(montoPagado) : undefined;
    const hasTrackingData = [
      numeroExpediente,
      codigoVerificacion,
      fechaCita,
      fechaVencimientoResidencia,
      comprobantePagoNumero,
      notas
    ].some(value => value.trim().length > 0);

    if (!hasTrackingData) {
      setError('Ingresa al menos un dato de seguimiento, como expediente, código, fecha o nota.');
      return;
    }
    if (monto !== undefined && (!Number.isFinite(monto) || monto < 0)) {
      setError('El monto pagado debe ser un número válido mayor o igual a cero.');
      return;
    }
    if (fechaCita && fechaVencimientoResidencia && fechaVencimientoResidencia < fechaCita) {
      setError('La fecha de vencimiento no puede ser anterior a la fecha de cita.');
      return;
    }

    setError('');
    onSave({
      tramiteId,
      tramiteTitulo: selectedTramiteObj.title,
      numeroExpediente: numeroExpediente.trim() || undefined,
      codigoVerificacion: codigoVerificacion.trim() || undefined,
      fechaCita: fechaCita || undefined,
      fechaVencimientoResidencia: fechaVencimientoResidencia || undefined,
      estado,
      comprobantePagoNumero: comprobantePagoNumero.trim() || undefined,
      montoPagado: monto,
      notas,
      recordatorioActivo
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editing ? 'Editar trámite de Mi Carpeta' : 'Registrar Trámite en Mi Carpeta'}
      subtitle="Guarda tu número de expediente, citas y comprobantes"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
        {/* Tramite Selector */}
        <div className="space-y-1">
          <label className="font-bold text-slate-700 dark:text-slate-300">Tipo de Trámite:</label>
          <select
            value={tramiteId}
            onChange={e => setTramiteId(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-semibold text-slate-900 dark:text-white"
          >
            {TRAMITES_LIST.map(t => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        {/* State */}
        <div className="space-y-1">
          <label className="font-bold text-slate-700 dark:text-slate-300">Estado Actual:</label>
          <select
            value={estado}
            onChange={e => setEstado(e.target.value as ExpedienteUsuario['estado'])}
            className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-semibold text-slate-900 dark:text-white"
          >
            <option value="en_preparacion">📝 En Preparación de Requisitos</option>
            <option value="ingresado_digital">💻 Ingresado en Agencia Digital</option>
            <option value="cita_pendiente">📅 Cita Presencial Pendiente</option>
            <option value="observado">⚠️ Observado (Subsanación)</option>
            <option value="aprobado">✅ Aprobado / Resolución Emitida</option>
            <option value="finalizado">🎉 Finalizado y Entregado</option>
          </select>
        </div>

        {/* Numbers */}
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">N° de Expediente:</label>
            <input
              type="text"
              placeholder="Ej: LM260012345"
              value={numeroExpediente}
              onChange={e => setNumeroExpediente(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Cód. Verificación:</label>
            <input
              type="text"
              placeholder="Ej: 987654"
              value={codigoVerificacion}
              onChange={e => setCodigoVerificacion(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            />
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Fecha de Cita:</label>
            <input
              type="date"
              value={fechaCita}
              onChange={e => setFechaCita(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Vencimiento Residencia:</label>
            <input
              type="date"
              value={fechaVencimientoResidencia}
              onChange={e => setFechaVencimientoResidencia(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            />
          </div>
        </div>

        {/* Payment Voucher Info */}
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">N° Secuencia Pago:</label>
            <input
              type="text"
              placeholder="Voucher Págalo.pe"
              value={comprobantePagoNumero}
              onChange={e => setComprobantePagoNumero(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Monto Pagado (S/):</label>
            <input
              type="number"
              step="0.1"
              placeholder="Ej: 120.90"
              value={montoPagado}
              onChange={e => setMontoPagado(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-1">
          <label className="font-bold text-slate-700 dark:text-slate-300">Notas adicionales:</label>
          <textarea
            rows={2}
            placeholder="Recordatorios de documentos pendientes o sede..."
            value={notas}
            onChange={e => setNotas(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl resize-none"
          />
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={recordatorioActivo}
            onChange={e => setRecordatorioActivo(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          Recordarme la próxima fecha registrada
        </label>

        {error && <p className="text-xs font-semibold text-rose-600" role="alert">{error}</p>}

        {/* Submit */}
        <div className="pt-2 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 bg-migra-secondary hover:bg-rose-700 text-white font-bold rounded-xl shadow-md"
          >
            Guardar en Mi Carpeta
          </button>
        </div>
      </form>
    </Modal>
  );
};
