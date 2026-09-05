import { UIT_VALUES, CURRENT_UIT_YEAR, TASA_INTERES_LEGAL_MENSUAL } from '../data/legalData';
import { MultaCalculationParams, FraccionamientoSimulationResult, CuotaCronograma } from '../types/fraccionamiento';

export function calculateMulta(params: MultaCalculationParams): number {
  const uit = UIT_VALUES[params.uitYear] || UIT_VALUES[CURRENT_UIT_YEAR];
  const factor = params.porcentajeDiarioUit / 100;
  const total = params.diasExceso * (uit * factor);
  return Math.round(total * 100) / 100;
}

export function simulateFraccionamiento(
  montoTotalMulta: number,
  cuotaInicialMonto: number,
  numeroCuotas: number,
  tasaInteresMensual: number = TASA_INTERES_LEGAL_MENSUAL
): FraccionamientoSimulationResult {
  const cuotaInicialMinima = Math.round((montoTotalMulta * 0.10) * 100) / 100;
  const cuotaInicialElegida = Math.max(cuotaInicialMonto, cuotaInicialMinima);
  const saldoFinanciar = Math.max(0, montoTotalMulta - cuotaInicialElegida);
  
  const cuotasValidas = Math.min(Math.max(numeroCuotas, 2), 36);
  
  const capitalPorCuota = saldoFinanciar / cuotasValidas;
  const cronograma: CuotaCronograma[] = [];
  
  let saldoActual = saldoFinanciar;
  let totalInteresAcumulado = 0;
  
  const fechaHoy = new Date();
  
  for (let i = 1; i <= cuotasValidas; i++) {
    const fechaVence = new Date(fechaHoy);
    const targetMonth = fechaHoy.getMonth() + i;
    fechaVence.setDate(1);
    fechaVence.setMonth(targetMonth);
    fechaVence.setDate(Math.min(fechaHoy.getDate(), new Date(fechaVence.getFullYear(), fechaVence.getMonth() + 1, 0).getDate()));
    
    // Interés simple sobre saldo deudor
    const interesMes = Math.round((saldoActual * tasaInteresMensual) * 100) / 100;
    totalInteresAcumulado += interesMes;
    
    const cuotaTotal = Math.round((capitalPorCuota + interesMes) * 100) / 100;
    saldoActual = Math.max(0, Math.round((saldoActual - capitalPorCuota) * 100) / 100);
    
    cronograma.push({
      numeroCuota: i,
      fechaVencimiento: fechaVence.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }),
      montoCapital: Math.round(capitalPorCuota * 100) / 100,
      montoInteres: interesMes,
      montoTotalCuota: cuotaTotal,
      saldoRestante: saldoActual
    });
  }
  
  const totalPagarConInteres = Math.round((cuotaInicialElegida + saldoFinanciar + totalInteresAcumulado) * 100) / 100;
  const cuotaMensualEstimada = cronograma.length > 0 ? cronograma[0].montoTotalCuota : 0;
  
  const uit = UIT_VALUES[CURRENT_UIT_YEAR];
  const cuotaMinimaPermitida = uit * 0.03; // 3% de la UIT aprox S/ 165
  
  const mensajesValidacion: string[] = [];
  let cumple = true;
  
  if (cuotaInicialElegida < cuotaInicialMinima) {
    cumple = false;
    mensajesValidacion.push(`La cuota inicial no puede ser inferior al 10% legal (S/ ${cuotaInicialMinima.toFixed(2)}).`);
  }
  
  if (cuotaMensualEstimada < cuotaMinimaPermitida && saldoFinanciar > 0) {
    cumple = false;
    mensajesValidacion.push(`Aviso: La cuota mensual estimada (S/ ${cuotaMensualEstimada.toFixed(2)}) es cercana al mínimo legal de 3% de la UIT (S/ ${cuotaMinimaPermitida.toFixed(2)}). Te sugerimos reducir el número de cuotas.`);
  }
  
  return {
    totalMulta: montoTotalMulta,
    cuotaInicialMinima,
    cuotaInicialElegida,
    saldoFinanciar: Math.round(saldoFinanciar * 100) / 100,
    numeroCuotas: cuotasValidas,
    cuotaMensualEstimada,
    interesMensualAplicado: tasaInteresMensual,
    totalPagarConInteres,
    cronograma,
    cumpleRequisitosLegales: cumple,
    mensajesValidacion
  };
}
