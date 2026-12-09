export const UIT_VALUES: Record<number, number> = {
  2024: 5150,
  2025: 5350,
  2026: 5500
};

export const CURRENT_UIT_YEAR = 2026;
export const CURRENT_UIT = UIT_VALUES[CURRENT_UIT_YEAR];

/** Tasas revisadas contra el TUPA vigente (D.S. N.° 008-2025-IN) y fichas gob.pe. */
export const FEES_VERIFIED_AT = '2026-10-01';
export const FEES_SOURCE =
  'TUPA de Migraciones (D.S. N.° 008-2023-IN, modificado por D.S. N.° 008-2025-IN) y fichas de gob.pe. Confirma el concepto y el monto en Págalo.pe antes de pagar: un mismo código agrupa varios servicios.';

export const FRACCIONAMIENTO_RULES = {
  cuotaInicialMinimaRatio: 0.05,
  cuotaMensualMinimaUitRatio: 0.02,
  deudaMinimaExcluidaUitRatio: 0.05,
  minCuotas: 2,
  maxCuotas: 36,
  generaIntereses: false,
  norma: 'Resolución de Superintendencia N.° 000091-2023-MIGRACIONES'
} as const;

export const MULTA_TIPOS = {
  exceso_permanencia: {
    porcentajeDiarioUit: 0.1,
    label: 'Exceso de permanencia (0,1% de la UIT por día)'
  },
  no_prorroga: {
    porcentajeDiarioUit: 1,
    label: 'Residente que no solicitó la prórroga (1% de la UIT por día)'
  }
} as const;

const PAGALO = 'https://www.gob.pe/7815-pagar-online-tramites-y-servicios-del-estado-pagalo-pe';
const AGENCIA = 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio';

export const PAGALO_CODES = {
  PASAPORTE_ELECTRONICO: {
    code: '01810',
    concept: 'Expedición de pasaporte electrónico ordinario',
    amount: 120.9,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Monto del pasaporte ordinario. La expedición de urgencia y el enrolamiento móvil tienen otros montos en el mismo grupo de códigos.'
  },
  PRORROGA_RESIDENCIA: {
    code: '07566',
    concept: 'Prórroga de residencia',
    amount: 20.2,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Plazo de atención publicado: 5 días hábiles. Presenta la solicitud unos 30 días antes del vencimiento.'
  },
  CAMBIO_ESPECIAL: {
    code: '07568',
    concept: 'Cambio de calidad migratoria especial residente (CPP a carné)',
    amount: 40.6,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'El código 07568 cubre varios cambios de calidad con montos distintos. En Págalo elige “especial residente” y confirma S/ 40.60.'
  },
  CAMBIO_CALIDAD: {
    code: '07568',
    concept: 'Cambio de calidad migratoria residente (trabajador, familiar y afines)',
    amount: 161.4,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Trabajador residente y familiar residente figuran en S/ 161.40. Otras calidades del mismo código tienen otro monto. La residencia permanente publicada en gob.pe es S/ 162.50.'
  },
  REGISTRO_BIOMETRICO: {
    code: null,
    concept: 'Cita de registro biométrico',
    amount: 0,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: AGENCIA,
    gratuito: true,
    nota: 'La cita de captura de huellas y foto no tiene una tasa propia verificada. El derecho del carné se paga en el trámite de cambio de calidad, duplicado o el procedimiento que lo origina.'
  },
  PERMISO_TRABAJAR_FIRMAR: {
    code: null,
    concept: 'Permiso especial para suscribir documentos',
    amount: 0,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: AGENCIA,
    gratuito: true,
    nota: 'El TUPA lo califica como gratuito y de hasta 5 días hábiles. No autoriza actividades que generen renta como dependiente o independiente.'
  },
  PERMISO_VIAJAR: {
    code: null,
    concept: 'Permiso especial de viaje con trámite de cambio o prórroga en curso',
    amount: 0,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: AGENCIA,
    gratuito: true,
    nota: 'Gratuito. Solicítalo al menos 48 horas antes de salir. Plazo de atención publicado: hasta 7 días hábiles. Vale para una salida y hasta 30 días.'
  },
  MOVIMIENTO_MIGRATORIO: {
    code: '07561',
    concept: 'Certificado de movimiento migratorio',
    amount: 15.1,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Vigencia oficial: 3 meses. El código 07561 agrupa varios certificados. Elige “Certificado de movimiento migratorio” y confirma S/ 15.10.'
  },
  DUPLICADO_CARNE: {
    code: '07561',
    concept: 'Duplicado de carné de extranjería, CTM, CPP u otro documento de Migraciones',
    amount: 20.2,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Mismo código que otros certificados. En Págalo elige el duplicado de carné y confirma S/ 20.20. Plazo publicado: hasta 3 días hábiles.'
  },
  MODIFICACION_DATOS: {
    code: '07561',
    concept: 'Actualización de datos con emisión de documento',
    amount: 20.2,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Con emisión de documento: S/ 20.20. Sin emisión de documento el TUPA publica S/ 5.00, también bajo el código 07561. Confirma el concepto exacto al pagar.'
  },
  NACIONALIZACION_MATRIMONIO: {
    code: '07564',
    concept: 'Nacionalidad peruana por matrimonio',
    amount: 204.4,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'El código 07564 agrupa varios procedimientos de nacionalidad. Elige matrimonio y confirma S/ 204.40.'
  },
  NACIONALIZACION_NATURALIZACION: {
    code: '07564',
    concept: 'Nacionalidad peruana por naturalización',
    amount: 301.5,
    currency: 'PEN' as const,
    tupaItem: 'TUPA',
    paymentUrl: PAGALO,
    gratuito: false,
    nota: 'Mismo código que el matrimonio, con otro monto. Elige naturalización y confirma S/ 301.50.'
  }
};

export const OFFICIAL_PORTALS = {
  AGENCIA_DIGITAL: AGENCIA,
  CITAS_EN_LINEA: 'https://citaspasaporte.migraciones.gob.pe/citas-pasaporte-v2/',
  PAGALO_PE: PAGALO,
  CONSULTA_ESTADO_TRAMITE: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/consulta-tramite',
  SUNAT_CLAVE_SOL: 'https://e-consultaruc.sunat.gob.pe/cl-ti-itmrconsruc/FrameCriterioBusquedaWeb.jsp',
  TAM_VIRTUAL: 'https://www.gob.pe/159-tarjeta-andina-de-migracion-tam',
  INTERPOL_CITAS: 'https://www.gob.pe/7307-obtener-ficha-de-canje-internacional-interpol',
  MIGRACIONES_WEB: 'https://www.gob.pe/migraciones',
  MIGRACIONES_TUPA:
    'https://www.gob.pe/institucion/migraciones/informes-publicaciones/2770424-texto-unico-de-procedimientos-administrativos-tupa'
};
