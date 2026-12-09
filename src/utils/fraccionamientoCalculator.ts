import {
  UIT_VALUES,
  CURRENT_UIT_YEAR,
  FRACCIONAMIENTO_RULES,
  MULTA_TIPOS
} from '../data/legalData';
import { MultaCalculationParams, FraccionamientoSimulationResult, CuotaCronograma } from '../types/fraccionamiento';

function dailyPercent(tipo: MultaCalculationParams['tipoInfraccion']): number | null {
  switch (tipo) {
    case 'exceso_permanencia':
      return MULTA_TIPOS.exceso_permanencia.porcentajeDiarioUit;
    case 'no_prorroga':
      return MULTA_TIPOS.no_prorroga.porcentajeDiarioUit;
    case 'laboral_sin_autorizacion':
      return null;
    default: {
      const pending: never = tipo;
      return pending;
    }
  }
}

export function calculateMulta(params: MultaCalculationParams): number {
  const percent = dailyPercent(params.tipoInfraccion);
  if (percent === null) return 0;
  const uit = UIT_VALUES[params.uitYear] || UIT_VALUES[CURRENT_UIT_YEAR];
  const total = params.diasExceso * (uit * (percent / 100));
  return Math.round(total * 100) / 100;
}

export function simulateFraccionamiento(
  montoTotalMulta: number,
  cuotaInicialMonto: number,
  numeroCuotas: number
): FraccionamientoSimulationResult {
  const uit = UIT_VALUES[CURRENT_UIT_YEAR];
  const cuotaInicialMinima = Math.round(montoTotalMulta * FRACCIONAMIENTO_RULES.cuotaInicialMinimaRatio * 100) / 100;
  const cuotaInicialElegida = Math.max(cuotaInicialMonto, cuotaInicialMinima);
  const saldoFinanciar = Math.max(0, Math.round((montoTotalMulta - cuotaInicialElegida) * 100) / 100);
  const cuotasValidas = Math.min(
    Math.max(numeroCuotas, FRACCIONAMIENTO_RULES.minCuotas),
    FRACCIONAMIENTO_RULES.maxCuotas
  );
  const capitalPorCuota = cuotasValidas > 0 ? saldoFinanciar / cuotasValidas : 0;
  const cronograma: CuotaCronograma[] = [];
  const fechaHoy = new Date();
  let saldoActual = saldoFinanciar;

  for (let i = 1; i <= cuotasValidas; i++) {
    const fechaVence = new Date(fechaHoy);
    const targetMonth = fechaHoy.getMonth() + i;
    fechaVence.setDate(1);
    fechaVence.setMonth(targetMonth);
    fechaVence.setDate(Math.min(fechaHoy.getDate(), new Date(fechaVence.getFullYear(), fechaVence.getMonth() + 1, 0).getDate()));

    const montoCapital = Math.round(capitalPorCuota * 100) / 100;
    saldoActual = Math.max(0, Math.round((saldoActual - montoCapital) * 100) / 100);
    cronograma.push({
      numeroCuota: i,
      fechaVencimiento: fechaVence.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }),
      montoCapital,
      montoInteres: 0,
      montoTotalCuota: montoCapital,
      saldoRestante: saldoActual
    });
  }

  const cuotaMensualEstimada = cronograma.length > 0 ? cronograma[0].montoTotalCuota : 0;
  const cuotaMinimaPermitida = Math.round(uit * FRACCIONAMIENTO_RULES.cuotaMensualMinimaUitRatio * 100) / 100;
  const deudaMinimaParaFraccionar = Math.round(uit * FRACCIONAMIENTO_RULES.deudaMinimaExcluidaUitRatio * 100) / 100;
  const mensajesValidacion: string[] = [];
  let cumple = true;

  if (montoTotalMulta <= deudaMinimaParaFraccionar) {
    cumple = false;
    mensajesValidacion.push(
      `El reglamento no admite fraccionar multas de hasta el 5% de la UIT (S/ ${deudaMinimaParaFraccionar.toFixed(2)}).`
    );
  }

  if (cuotaInicialMonto > 0 && cuotaInicialMonto < cuotaInicialMinima) {
    cumple = false;
    mensajesValidacion.push(
      `La cuota inicial no puede ser menor al 5% de la deuda (S/ ${cuotaInicialMinima.toFixed(2)}). La simulación usa ese mínimo.`
    );
  }

  if (cuotaMensualEstimada < cuotaMinimaPermitida && saldoFinanciar > 0) {
    cumple = false;
    mensajesValidacion.push(
      `Cada cuota debe ser de al menos el 2% de la UIT (S/ ${cuotaMinimaPermitida.toFixed(2)}). Reduce el número de cuotas.`
    );
  }

  mensajesValidacion.push(
    'Estimación referencial, sin intereses. El cronograma oficial lo fija Migraciones en la resolución que aprueba el fraccionamiento.'
  );

  return {
    totalMulta: montoTotalMulta,
    cuotaInicialMinima,
    cuotaInicialElegida: Math.round(cuotaInicialElegida * 100) / 100,
    saldoFinanciar,
    numeroCuotas: cuotasValidas,
    cuotaMensualEstimada,
    interesMensualAplicado: 0,
    totalPagarConInteres: Math.round(montoTotalMulta * 100) / 100,
    cronograma,
    cumpleRequisitosLegales: cumple,
    mensajesValidacion
  };
}
