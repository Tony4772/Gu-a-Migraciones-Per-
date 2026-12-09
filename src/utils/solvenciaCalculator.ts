import { SolvenciaEvaluationParams, SolvenciaEvaluationResult } from '../types/solvencia';

export function evaluateSolvencia(params: SolvenciaEvaluationParams): SolvenciaEvaluationResult {
  const observaciones: string[] = [];
  const documentosRequeridos: string[] = [];
  const recomendacionesPasos: string[] = [];
  
  observaciones.push(
    'Orientación interna de la app. Estos montos no son un mínimo legal publicado por Migraciones y no equivalen a una aprobación del trámite.'
  );

  let ingresoMinimoRequerido = 1400;
  
  if (params.calidadDeseada.includes('Familiar')) {
    ingresoMinimoRequerido = 1200;
  } else if (params.calidadDeseada.includes('Inversionista')) {
    ingresoMinimoRequerido = 5000;
  } else if (params.calidadDeseada.includes('Trabajador')) {
    ingresoMinimoRequerido = 1500;
  }
  
  const diferencia = params.ingresoBrutoMensual - ingresoMinimoRequerido;
  let aprobado = diferencia >= 0;
  let nivelRiesgo: 'bajo' | 'medio' | 'alto' = 'bajo';
  
  if (!params.tieneRucActivo && (params.tipoIngreso === 'cuarta' || params.tipoIngreso === 'mixto')) {
    aprobado = false;
    nivelRiesgo = 'alto';
    observaciones.push('Para ingresos por 4ta categoría es obligatorio tener RUC en estado ACTIVO y condición HABIDO en SUNAT.');
    recomendacionesPasos.push('Activa tu RUC 10 con clave SOL y asegúrate de declarar tu domicilio fiscal en estado HABIDO.');
  }
  
  if (params.tipoIngreso === 'cuarta') {
    documentosRequeridos.push('Ficha RUC actualizada de SUNAT (Estado: Activo y Habido).');
    documentosRequeridos.push('Recibos por Honorarios Electrónicos (RHE) de los últimos 3 meses continuos.');
    documentosRequeridos.push('Declaración Jurada Anual de Impuesto a la Renta (si superas las 7 UIT) o pagos a cuenta mensuales (Formulario Virtual 616).');
    documentosRequeridos.push('Reporte Tributario para Terceros generado desde SUNAT Operaciones en Línea.');
    
    if (params.mesesContinuosDeclarados < 3) {
      nivelRiesgo = 'medio';
      observaciones.push(`Cuentas con ${params.mesesContinuosDeclarados} meses continuos. Migraciones suele exigir un historial de al menos 3 a 6 meses de emisión de RHE.`);
    }
  } else if (params.tipoIngreso === 'quinta') {
    documentosRequeridos.push('Contrato de trabajo a plazo determinado o indeterminado debidamente suscrito y registrado.');
    documentosRequeridos.push('Últimas 3 boletas de pago mensuales firmadas y selladas por el empleador.');
    documentosRequeridos.push('Ficha RUC del empleador (Persona Jurídica o Natural con negocio).');
    documentosRequeridos.push('Constancia de alta del trabajador en el T-Registro (SUNAT PLAME).');
    
    if (!params.tieneContratoTrabajo) {
      aprobado = false;
      nivelRiesgo = 'alto';
      observaciones.push('Es indispensable contar con un contrato de trabajo formal para sustentar ingresos de 5ta categoría.');
    }
  } else if (params.tipoIngreso === 'mixto') {
    documentosRequeridos.push('Ficha RUC actualizada de SUNAT (Estado: Activo y Habido).');
    documentosRequeridos.push('Recibos por Honorarios Electrónicos y últimas 3 boletas de pago.');
    documentosRequeridos.push('Contrato de trabajo o documento que sustente la relación laboral.');
    if (!params.tieneContratoTrabajo) {
      aprobado = false;
      nivelRiesgo = 'alto';
      observaciones.push('Para ingresos mixtos debes sustentar tanto la actividad independiente como la relación laboral.');
    }
  } else if (params.tipoIngreso === 'ahorros' || params.tipoIngreso === 'remesas') {
    documentosRequeridos.push('Estados de cuenta bancarios de entidad financiera peruana supervisada por la SBS (últimos 3 a 6 meses).');
    documentosRequeridos.push('Declaración jurada de origen lícito de los fondos.');
    
    if ((params.saldoPromedioBancario || 0) < ingresoMinimoRequerido * 6) {
      nivelRiesgo = 'medio';
      observaciones.push('Se recomienda que el saldo promedio acumulado en la cuenta cubra al menos 6 meses de subsistencia en el país.');
    }
  }
  
  if (diferencia < 0) {
    nivelRiesgo = 'alto';
    observaciones.push(`Tus ingresos mensuales (S/ ${params.ingresoBrutoMensual.toFixed(2)}) están por debajo del mínimo referencial requerido (S/ ${ingresoMinimoRequerido.toFixed(2)}).`);
    recomendacionesPasos.push('Considera declarar ingresos complementarios o sustentar ahorros bancarios adicionales para alcanzar la solvencia requerida.');
  } else {
    recomendacionesPasos.push('Descarga tu Reporte Tributario de SUNAT con código de verificación QR para adjuntarlo en tu expediente de la Agencia Digital.');
  }
  
  return {
    aprobado,
    nivelRiesgo,
    ingresoMinimoRequerido,
    excedenteODeficit: Math.round(diferencia * 100) / 100,
    documentosRequeridos,
    observaciones,
    recomendacionesPasos
  };
}
