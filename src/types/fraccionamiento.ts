export interface MultaCalculationParams {
  diasExceso: number;
  tipoInfraccion: 'exceso_permanencia' | 'no_prorroga' | 'laboral_sin_autorizacion';
  uitYear: number;
  porcentajeDiarioUit: number; // usually 0.1% or 1% of UIT
}

export interface FraccionamientoSimulationResult {
  totalMulta: number;
  cuotaInicialMinima: number; // Minimum 10%
  cuotaInicialElegida: number;
  saldoFinanciar: number;
  numeroCuotas: number;
  cuotaMensualEstimada: number;
  interesMensualAplicado: number; // Tasa de Interés Legal Efectiva
  totalPagarConInteres: number;
  cronograma: CuotaCronograma[];
  cumpleRequisitosLegales: boolean;
  mensajesValidacion: string[];
}

export interface CuotaCronograma {
  numeroCuota: number;
  fechaVencimiento: string;
  montoCapital: number;
  montoInteres: number;
  montoTotalCuota: number;
  saldoRestante: number;
}
