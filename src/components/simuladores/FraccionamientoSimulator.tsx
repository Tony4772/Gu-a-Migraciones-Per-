import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Calendar,
  DollarSign,
  AlertCircle,
  Table,
  CheckCircle,
  Share2,
  Bookmark,
  Info,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { UIT_VALUES, CURRENT_UIT_YEAR, MULTA_TIPOS, FRACCIONAMIENTO_RULES, OFFICIAL_PORTALS } from '../../data/legalData';
import { MultaCalculationParams } from '../../types/fraccionamiento';
import { calculateMulta, simulateFraccionamiento } from '../../utils/fraccionamientoCalculator';
import { formatPEN, formatDate, shareContent, triggerHaptic } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';

export const FraccionamientoSimulator: React.FC = () => {
  const { saveSimulation, savedSimulations } = useApp();

  const [diasExceso, setDiasExceso] = useState<number>(45);
  const [tipoInfraccion, setTipoInfraccion] = useState<Exclude<MultaCalculationParams['tipoInfraccion'], 'laboral_sin_autorizacion'>>('exceso_permanencia');
  const [selectedUitYear, setSelectedUitYear] = useState<number>(CURRENT_UIT_YEAR);
  const [cuotaInicialPercent, setCuotaInicialPercent] = useState<number>(5);
  const [numeroCuotas, setNumeroCuotas] = useState<number>(6);
  const [showTableModal, setShowTableModal] = useState<boolean>(false);
  const [savedFeedback, setSavedFeedback] = useState<boolean>(false);

  // Calculate fine & simulation
  const totalMulta = useMemo(() => {
    return calculateMulta({
      diasExceso,
      tipoInfraccion,
      uitYear: selectedUitYear,
      porcentajeDiarioUit: MULTA_TIPOS[tipoInfraccion].porcentajeDiarioUit
    });
  }, [diasExceso, selectedUitYear, tipoInfraccion]);

  const cuotaInicialCalculada = (totalMulta * cuotaInicialPercent) / 100;

  const simulation = useMemo(() => {
    return simulateFraccionamiento(totalMulta, cuotaInicialCalculada, numeroCuotas);
  }, [totalMulta, cuotaInicialCalculada, numeroCuotas]);

  const handleSave = () => {
    saveSimulation(simulation);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleShare = () => {
    shareContent(
      'Simulación de Fraccionamiento de Multa Migraciones',
      `Simulación de Multa Migratoria:\n` +
      `• Días de exceso: ${diasExceso}\n` +
      `• Total Multa: ${formatPEN(simulation.totalMulta)}\n` +
      `• Cuota Inicial (${cuotaInicialPercent}%): ${formatPEN(simulation.cuotaInicialElegida)}\n` +
      `• Saldo en ${simulation.numeroCuotas} cuotas de aprox: ${formatPEN(simulation.cuotaMensualEstimada)}/mes\n` +
      `Calculado con Guía Migraciones Perú.`
    );
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      {/* Parameters Card */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-migra-primary/10 dark:bg-sky-950/60 rounded-xl text-migra-primary dark:text-sky-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              Estimación de multa migratoria
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Referencia según el tipo de infracción. La liquidación oficial la emite Migraciones.
            </p>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Days Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Días de Exceso de Permanencia:
            </label>
            <div className="relative">
              <input
                type="number"
                min={1}
                max={3650}
                value={diasExceso}
                onChange={e => setDiasExceso(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-migra-primary"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">
                días
              </span>
            </div>
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="tipo-infraccion">
              Tipo de infracción:
            </label>
            <select
              id="tipo-infraccion"
              value={tipoInfraccion}
              onChange={e => {
                const value = e.target.value;
                if (value === 'exceso_permanencia' || value === 'no_prorroga') {
                  setTipoInfraccion(value);
                }
              }}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-migra-primary"
            >
              <option value="exceso_permanencia">{MULTA_TIPOS.exceso_permanencia.label}</option>
              <option value="no_prorroga">{MULTA_TIPOS.no_prorroga.label}</option>
            </select>
          </div>

          {/* UIT Year */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Valor de la UIT (Año):
            </label>
            <select
              value={selectedUitYear}
              onChange={e => setSelectedUitYear(parseInt(e.target.value))}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-migra-primary"
            >
              {Object.entries(UIT_VALUES).map(([year, val]) => (
                <option key={year} value={year}>
                  Año {year} - S/ {val.toLocaleString()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Fine Total Highlight */}
        <div className="bg-gradient-to-r from-migra-primary to-slate-800 text-white p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-300 tracking-wider">
              Total Multa Acumulada
            </span>
            <div className="text-2xl sm:text-3xl font-black text-white">
              {formatPEN(simulation.totalMulta)}
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-300">Costo por día:</span>
            <div className="text-xs font-bold text-migra-accent">
              {formatPEN(UIT_VALUES[selectedUitYear] * (MULTA_TIPOS[tipoInfraccion].porcentajeDiarioUit / 100))} / día
            </div>
          </div>
        </div>
      </div>

      {/* Fraccionamiento Configuration */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-4">
        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
          <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          Simulación de Cuotas y Fraccionamiento
        </h4>

        {/* Initial Payment Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              Cuota Inicial a Pagar:
            </span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
              {cuotaInicialPercent}% ({formatPEN(simulation.cuotaInicialElegida)})
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={70}
            step={5}
            value={cuotaInicialPercent}
            onChange={e => setCuotaInicialPercent(parseInt(e.target.value))}
            className="w-full accent-migra-secondary h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Mínimo legal (5%)</span>
            <span>70%</span>
          </div>
        </div>

        {/* Number of installments Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              Número de Meses / Cuotas:
            </span>
            <span className="font-extrabold text-migra-primary dark:text-sky-400">
              {numeroCuotas} meses ({formatPEN(simulation.cuotaMensualEstimada)}/mes)
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={36}
            step={1}
            value={numeroCuotas}
            onChange={e => setNumeroCuotas(parseInt(e.target.value))}
            className="w-full accent-migra-primary dark:accent-sky-400 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>2 cuotas</span>
            <span>12 cuotas</span>
            <span>24 cuotas</span>
            <span>36 cuotas (máx)</span>
          </div>
        </div>

        {/* Summary Breakdown Cards */}
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Saldo a Financiar</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              {formatPEN(simulation.saldoFinanciar)}
            </span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Cuota Mensual Aprox.</span>
            <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
              {formatPEN(simulation.cuotaMensualEstimada)}
            </span>
          </div>
        </div>

        {/* Legal Warnings if any */}
        {simulation.mensajesValidacion.map((msg, i) => (
          <div
            key={i}
            className="flex items-start gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-800 dark:text-amber-300 text-[11px]"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{msg}</span>
          </div>
        ))}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setShowTableModal(true)}
            className="flex-1 py-2.5 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <Table className="w-4 h-4 text-migra-secondary" />
            <span>Ver Tabla de Cuotas</span>
          </button>

          <button
            onClick={handleSave}
            className="py-2.5 px-3 bg-migra-primary/10 dark:bg-sky-950/60 hover:bg-migra-primary/20 text-migra-primary dark:text-sky-400 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            {savedFeedback ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>¡Guardado!</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Guardar</span>
              </>
            )}
          </button>

          <button
            onClick={handleShare}
            className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 rounded-xl"
            aria-label="Compartir simulación"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Guide on how to request fraccionamiento */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder space-y-3">
        <h4 className="font-extrabold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Info className="w-4 h-4 text-migra-primary dark:text-sky-400" />
          ¿Cómo solicitar este fraccionamiento formalmente?
        </h4>

        <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
          <li>
            No hay una tasa aparte por pedir el fraccionamiento. El código 00677 es una multa, no el derecho de este trámite.
          </li>
          <li>
            Paga la cuota inicial de la multa (mínimo 5%, en esta simulación {formatPEN(simulation.cuotaInicialElegida)}) con el código que indique la resolución o Págalo.pe al elegir el concepto de la multa.
          </li>
          <li>
            Ingresa a la <strong>Agencia Digital de Migraciones</strong> y selecciona "Fraccionamiento de Deuda" o "Mesa de Partes Virtual".
          </li>
          <li>
            Adjunta la solicitud F-007 y los comprobantes de pago de la tasa y la cuota inicial.
          </li>
          <li>
            Migraciones emitirá tu <strong>Resolución de Fraccionamiento</strong> con el cronograma oficial de pagos mensuales.
          </li>
        </ol>

        <a
          href={OFFICIAL_PORTALS.AGENCIA_DIGITAL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-migra-primary hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          <span>Ir a la Agencia Digital de Migraciones</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {savedSimulations.length > 0 && (
        <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder space-y-2">
          <h4 className="font-extrabold text-xs text-slate-500 uppercase tracking-wider">Simulaciones guardadas en este teléfono</h4>
          <ul className="space-y-2">
            {savedSimulations.map((sim, index) => (
              <li key={`${sim.totalMulta}-${sim.numeroCuotas}-${index}`} className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 rounded-xl p-3">
                Multa {formatPEN(sim.totalMulta)} · inicial {formatPEN(sim.cuotaInicialElegida)} · {sim.numeroCuotas} cuotas de {formatPEN(sim.cuotaMensualEstimada)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Table Modal */}
      <Modal
        isOpen={showTableModal}
        onClose={() => setShowTableModal(false)}
        title="Cronograma de Amortización Mensual"
        subtitle={`${simulation.numeroCuotas} cuotas estimadas, sin intereses. Total: ${formatPEN(simulation.totalMulta)}. ${FRACCIONAMIENTO_RULES.norma}`}
        maxWidth="lg"
        footer={
          <button
            onClick={() => setShowTableModal(false)}
            className="w-full py-2.5 bg-migra-primary text-white font-bold text-xs rounded-xl"
          >
            Cerrar Cronograma
          </button>
        }
      >
        <div className="space-y-3">
          <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl flex items-center justify-between text-xs">
            <span>Cuota Inicial Pagada:</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {formatPEN(simulation.cuotaInicialElegida)}
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl">
            <table className="w-full text-[11px] text-left">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-2.5 text-center">N°</th>
                  <th className="p-2.5">Vencimiento</th>
                  <th className="p-2.5 text-right">Cuota</th>
                  <th className="p-2.5 text-right font-extrabold">Total</th>
                  <th className="p-2.5 text-right">Saldo Restante</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {simulation.cronograma.map(c => (
                  <tr key={c.numeroCuota} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-2.5 font-bold text-center">{c.numeroCuota}</td>
                    <td className="p-2.5 font-medium">{c.fechaVencimiento}</td>
                    <td className="p-2.5 text-right">{formatPEN(c.montoCapital)}</td>
                    <td className="p-2.5 text-right font-bold text-emerald-600 dark:text-emerald-400">
                      {formatPEN(c.montoTotalCuota)}
                    </td>
                    <td className="p-2.5 text-right text-slate-400">{formatPEN(c.saldoRestante)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Modal>
    </div>
  );
};
