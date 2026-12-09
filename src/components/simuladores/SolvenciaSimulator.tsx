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
  Info,
  Search,
  Check,
  Sparkles,
  AlertOctagon
} from 'lucide-react';
import { TipoIngreso } from '../../types/solvencia';
import { evaluateSolvencia } from '../../utils/solvenciaCalculator';
import { formatPEN, triggerHaptic } from '../../utils/formatters';
import { OFFICIAL_PORTALS } from '../../data/legalData';

export const SolvenciaSimulator: React.FC = () => {
  // Solvencia Calculator State
  const [tipoIngreso, setTipoIngreso] = useState<TipoIngreso>('cuarta');
  const [calidadDeseada, setCalidadDeseada] = useState<string>('Trabajador Residente');
  const [ingresoBrutoMensual, setIngresoBrutoMensual] = useState<number>(2200);
  const [tieneRucActivo, setTieneRucActivo] = useState<boolean>(true);
  const [mesesContinuosDeclarados, setMesesContinuosDeclarados] = useState<number>(4);
  const [tieneContratoTrabajo, setTieneContratoTrabajo] = useState<boolean>(true);
  const [saldoPromedioBancario, setSaldoPromedioBancario] = useState<number>(5000);

  // RUC Preventive Validator State (from UX Specification)
  const [rucInput, setRucInput] = useState<string>('');
  const [rucEstado, setRucEstado] = useState<'ACTIVO' | 'SUSPENDIDO' | 'BAJA_OFICIO'>('ACTIVO');
  const [rucCondicion, setRucCondicion] = useState<'HABIDO' | 'NO_HABIDO' | 'NO_HALLADO'>('HABIDO');
  const [hasSearchedRuc, setHasSearchedRuc] = useState<boolean>(false);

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

  const validateRucFormat = (ruc: string) => {
    const clean = ruc.replace(/\D/g, '');
    return clean.length === 11;
  };

  const getRucTypeDescription = (ruc: string) => {
    if (ruc.startsWith('20')) return 'Persona Jurídica (Empresa)';
    if (ruc.startsWith('10')) return 'Persona Natural con Negocio (Empleador individual)';
    if (ruc.startsWith('15')) return 'Persona Extranjera con Negocio';
    return 'Tipo de Contribuyente Estándar';
  };

  const isRucApto = rucEstado === 'ACTIVO' && rucCondicion === 'HABIDO';
  const isRucRiesgoDomicilio = rucEstado === 'ACTIVO' && rucCondicion !== 'HABIDO';

  return (
    <div className="space-y-5 animate-in fade-in duration-150">
      {/* 1. SECCIÓN: VALIDADOR PREVENTIVO DE RUC Y EMPLEADORES (SUNAT - MIGRACIONES) */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              Validador Preventivo de RUC del Empleador (SUNAT)
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Evita rechazos: tu empresa contratante debe estar en estado <strong>ACTIVO y HABIDO</strong>
            </p>
          </div>
        </div>

        {/* RUC Input Form */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Ingresa el RUC de la empresa o contratante (11 dígitos):
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                maxLength={11}
                value={rucInput}
                onChange={e => setRucInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Ej: 20100072751"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-migra-primary"
              />
              {validateRucFormat(rucInput) && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-emerald-500/10 text-emerald-600 font-bold px-1.5 py-0.5 rounded-md">
                  11 dígitos ✓
                </span>
              )}
            </div>
            <a
              href={OFFICIAL_PORTALS.SUNAT_CLAVE_SOL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setHasSearchedRuc(true)}
              className="px-4 py-2.5 bg-migra-primary hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs text-center"
            >
              Consultar en SUNAT
            </a>
          </div>
          {hasSearchedRuc && (
            <p className="text-xs text-slate-500">
              La app no consulta SUNAT. Anota abajo el estado y la condición que viste en la página oficial.
            </p>
          )}
          {validateRucFormat(rucInput) && (
            <p className="text-[11px] text-slate-500 font-medium">
              💼 Clasificación: <strong>{getRucTypeDescription(rucInput)}</strong>
            </p>
          )}
        </div>

        {/* Simulación de Consulta RUC */}
        <div className="p-3.5 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              Anota lo que muestra la consulta oficial de SUNAT:
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">Estado del RUC:</span>
              <select
                value={rucEstado}
                onChange={e => setRucEstado(e.target.value as any)}
                className="w-full px-2.5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              >
                <option value="ACTIVO">🟢 ACTIVO</option>
                <option value="SUSPENDIDO">🔴 SUSPENSIÓN TEMPORAL</option>
                <option value="BAJA_OFICIO">🔴 BAJA DE OFICIO</option>
              </select>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">Condición de Domicilio:</span>
              <select
                value={rucCondicion}
                onChange={e => setRucCondicion(e.target.value as any)}
                className="w-full px-2.5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              >
                <option value="HABIDO">🟢 HABIDO</option>
                <option value="NO_HABIDO">🟠 NO HABIDO</option>
                <option value="NO_HALLADO">🟠 NO HALLADO</option>
              </select>
            </div>
          </div>

          {/* Resultado Visual de RUC */}
          <div
            className={`p-4 rounded-2xl border transition-all ${
              isRucApto
                ? 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-900 text-emerald-950 dark:text-emerald-100'
                : isRucRiesgoDomicilio
                ? 'bg-amber-50/80 dark:bg-amber-950/20 border-amber-300 dark:border-amber-900 text-amber-950 dark:text-amber-100'
                : 'bg-rose-50/80 dark:bg-rose-950/20 border-rose-300 dark:border-rose-900 text-rose-950 dark:text-rose-100'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isRucApto ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : isRucRiesgoDomicilio ? (
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <h4 className="font-extrabold text-xs sm:text-sm">
                  {isRucApto
                    ? 'Según lo anotado, el RUC figura activo y habido'
                    : isRucRiesgoDomicilio
                    ? 'Según lo anotado, el domicilio no está habido'
                    : 'Según lo anotado, el RUC no está activo'}
                </h4>
                <p className="text-xs leading-relaxed opacity-90">
                  {isRucApto
                    ? 'Esto no verifica el RUC. Contrasta el estado en la consulta pública de SUNAT antes de presentar el expediente.'
                    : isRucRiesgoDomicilio
                    ? 'La SUNAT no tiene ubicado el domicilio de tu empleador. Migraciones observará tu expediente. Solicita a la empresa que confirme su domicilio ante SUNAT antes de presentar el trámite.'
                    : 'Esta empresa no se encuentra operando regularmente ante SUNAT. Migraciones rechazará cualquier solicitud respaldada por esta entidad.'}
                </p>
              </div>
            </div>
          </div>

          <a
            href={OFFICIAL_PORTALS.SUNAT_CLAVE_SOL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <span>Consultar RUC en SUNAT Virtual Oficial</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* 2. SECCIÓN: EVALUADOR DE SOLVENCIA ECONÓMICA PERSONAL */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              Calculadora de Solvencia Económica Personal
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Verifica el ingreso mínimo computable y documentos requeridos
            </p>
          </div>
        </div>

        {/* Tipo de Ingreso Switcher */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Fuente Principal de tus Ingresos:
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
            <option value="Inversionista">Inversionista / Empresarial (10 UIT+)</option>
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
              <span>Cuento con Contrato de Trabajo firmado por 1 año y registrado en el MINTRA</span>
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
                {evaluation.aprobado ? 'Referencia: por encima del umbral orientativo' : 'Referencia: faltan sustento o ingresos'}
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
            Documentos Tributarios que debes adjuntar a tu expediente:
          </h5>
          <ul className="space-y-1.5 text-xs list-disc list-inside leading-relaxed bg-white/80 dark:bg-black/40 p-3.5 rounded-2xl">
            {evaluation.documentosRequeridos.map((doc, i) => (
              <li key={i} className="font-medium">
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
