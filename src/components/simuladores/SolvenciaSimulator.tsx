import React, { useState, useMemo } from 'react';
import {
  FileSpreadsheet,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Building,
  UserCheck,
  ShieldAlert,
  ExternalLink,
  Info
} from 'lucide-react';
import { TipoIngreso } from '../../types/solvencia';
import { evaluateSolvencia } from '../../utils/solvenciaCalculator';
import { formatPEN, triggerHaptic } from '../../utils/formatters';
import { OFFICIAL_PORTALS } from '../../data/legalData';

export const SolvenciaSimulator: React.FC = () => {
  const [tipoIngreso, setTipoIngreso] = useState<TipoIngreso>('cuarta');
  const [calidadDeseada, setCalidadDeseada] = useState<string>('Trabajador Residente');
  const [ingresoBrutoMensual, setIngresoBrutoMensual] = useState<number>(2200);
  const [tieneRucActivo, setTieneRucActivo] = useState<boolean>(true);
  const [mesesContinuosDeclarados, setMesesContinuosDeclarados] = useState<number>(4);
  const [tieneContratoTrabajo, setTieneContratoTrabajo] = useState<boolean>(true);
  const [saldoPromedioBancario, setSaldoPromedioBancario] = useState<number>(5000);

  const evaluation = useMemo(() => {
    return evaluateSolvencia({
      tipoIngreso,
      calidadDeseada,
      ingresoBrutoMensual,
      tieneRucActivo,
      mesesContinuosDeclarados,
      tieneContratoTrabajo,
      saldoPromedioBancario
    });
  }, [
    tipoIngreso,
    calidadDeseada,
    ingresoBrutoMensual,
    tieneRucActivo,
    mesesContinuosDeclarados,
    tieneContratoTrabajo,
    saldoPromedioBancario
  ]);

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      {/* Form Card */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              Evaluador de Solvencia Económica & RUC (SUNAT)
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Verifica si cumples los requisitos de ingresos para tu trámite de residencia
            </p>
          </div>
        </div>

        {/* Tipo de Ingreso Switcher */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Fuente Principal de Ingresos:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'cuarta', label: '4ta Cat. (Honorarios)' },
              { id: 'quinta', label: '5ta Cat. (Planilla)' },
              { id: 'mixto', label: 'Mixto (RUC + Planilla)' },
              { id: 'ahorros', label: 'Ahorros / Rentas' },
            ].map(tipo => (
              <button
                key={tipo.id}
                onClick={() => {
                  triggerHaptic();
                  setTipoIngreso(tipo.id as TipoIngreso);
                }}
                className={`p-2.5 rounded-xl text-xs font-bold transition-all text-center ${
                  tipoIngreso === tipo.id
                    ? 'bg-migra-primary text-white dark:bg-sky-500 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {tipo.label}
              </button>
            ))}
          </div>
        </div>

        {/* Calidad Migratoria Target */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Calidad Migratoria a Solicitar:
          </label>
          <select
            value={calidadDeseada}
            onChange={e => setCalidadDeseada(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-migra-primary"
          >
            <option value="Trabajador Residente">Trabajador Residente (Dependiente o Independiente)</option>
            <option value="Familiar de Residente">Familiar de Residente / Familiar de Peruano</option>
            <option value="Especial Residente">Especial Residente (CPP a Residencia)</option>
            <option value="Inversionista">Inversionista / Empresarial</option>
          </select>
        </div>

        {/* Ingreso Bruto Mensual Slider/Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              Ingreso Promedio Mensual:
            </span>
            <span className="font-extrabold text-migra-primary dark:text-sky-400 text-sm">
              {formatPEN(ingresoBrutoMensual)}
            </span>
          </div>
          <input
            type="range"
            min={500}
            max={10000}
            step={100}
            value={ingresoBrutoMensual}
            onChange={e => setIngresoBrutoMensual(parseInt(e.target.value))}
            className="w-full accent-emerald-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>S/ 500</span>
            <span>S/ 1,400 (Base)</span>
            <span>S/ 5,000</span>
            <span>S/ 10,000</span>
          </div>
        </div>

        {/* Conditional Fields based on Tipo Ingreso */}
        {tipoIngreso === 'cuarta' && (
          <div className="p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800 dark:text-slate-200">
              <input
                type="checkbox"
                checked={tieneRucActivo}
                onChange={e => setTieneRucActivo(e.target.checked)}
                className="w-4 h-4 text-migra-primary rounded-sm"
              />
              <span>Tengo RUC 10 en estado ACTIVO y HABIDO ante la SUNAT</span>
            </label>

            <div className="space-y-1">
              <span className="text-[11px] text-slate-500 font-medium block">
                Meses continuos emitiendo Recibos por Honorarios: {mesesContinuosDeclarados} meses
              </span>
              <input
                type="range"
                min={1}
                max={12}
                value={mesesContinuosDeclarados}
                onChange={e => setMesesContinuosDeclarados(parseInt(e.target.value))}
                className="w-full accent-migra-primary h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        )}

        {tipoIngreso === 'quinta' && (
          <div className="p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800 dark:text-slate-200">
              <input
                type="checkbox"
                checked={tieneContratoTrabajo}
                onChange={e => setTieneContratoTrabajo(e.target.checked)}
                className="w-4 h-4 text-migra-primary rounded-sm"
              />
              <span>Cuento con Contrato de Trabajo firmado y registrado en el MINTRA</span>
            </label>
          </div>
        )}
      </div>

      {/* Result Diagnostic Card */}
      <div
        className={`rounded-3xl p-5 border shadow-md space-y-4 ${
          evaluation.aprobado
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
            : 'bg-rose-500/10 border-rose-500/30 text-rose-950 dark:text-rose-100'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {evaluation.aprobado ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-7 h-7 text-rose-600 dark:text-rose-400 shrink-0" />
            )}
            <div>
              <h4 className="font-extrabold text-base leading-tight">
                {evaluation.aprobado ? '¡Perfil Económico Apto!' : 'Requisitos Incompletos o en Riesgo'}
              </h4>
              <p className="text-xs opacity-80">
                Nivel de Riesgo Migratorio:{' '}
                <strong className="uppercase">{evaluation.nivelRiesgo}</strong>
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold opacity-75 block">Mínimo Solicitado</span>
            <span className="font-extrabold text-sm">{formatPEN(evaluation.ingresoMinimoRequerido)}</span>
          </div>
        </div>

        {/* Observations */}
        {evaluation.observaciones.length > 0 && (
          <div className="p-3 bg-white/70 dark:bg-black/30 rounded-xl space-y-1 text-xs">
            <span className="font-bold block">Observaciones Detectadas:</span>
            {evaluation.observaciones.map((obs, i) => (
              <p key={i} className="flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>{obs}</span>
              </p>
            ))}
          </div>
        )}

        {/* Mandatory Supporting Documents */}
        <div className="space-y-2 pt-1">
          <h5 className="font-extrabold text-xs uppercase tracking-wider">
            Documentos SUNAT que debes adjuntar:
          </h5>
          <ul className="space-y-1.5 text-xs list-disc list-inside leading-relaxed bg-white/80 dark:bg-black/40 p-3.5 rounded-2xl">
            {evaluation.documentosRequeridos.map((doc, i) => (
              <li key={i} className="font-medium">
                {doc}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Link to SUNAT */}
        <a
          href={OFFICIAL_PORTALS.SUNAT_CLAVE_SOL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs hover:bg-slate-100 transition-colors"
        >
          <span>Consultar Estado de RUC en SUNAT Virtual</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
