export type TipoIngreso = 'cuarta' | 'quinta' | 'mixto' | 'ahorros' | 'remesas';

export interface SolvenciaEvaluationParams {
  tipoIngreso: TipoIngreso;
  calidadDeseada: string;
  ingresoBrutoMensual: number;
  tieneRucActivo: boolean;
  mesesContinuosDeclarados: number;
  tieneContratoTrabajo: boolean;
  duracionContratoMeses?: number;
  saldoPromedioBancario?: number;
}

export interface SolvenciaEvaluationResult {
  aprobado: boolean;
  nivelRiesgo: 'bajo' | 'medio' | 'alto';
  ingresoMinimoRequerido: number;
  excedenteODeficit: number;
  documentosRequeridos: string[];
  observaciones: string[];
  recomendacionesPasos: string[];
}
