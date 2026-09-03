export const UIT_VALUES: Record<number, number> = {
  2024: 5150,
  2025: 5350,
  2026: 5500
};

export const CURRENT_UIT_YEAR = 2026;
export const CURRENT_UIT = UIT_VALUES[CURRENT_UIT_YEAR];

export const TASA_INTERES_LEGAL_MENSUAL = 0.0022; // ~0.22% mensual de interés legal efectivo BCRP

export const PAGALO_CODES = {
  PASAPORTE_ELECTRONICO: {
    code: '01810',
    concept: 'Expedición de Pasaporte Electrónico Ordinario',
    amount: 120.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 1.1',
    paymentUrl: 'https://pagalo.pe'
  },
  PRORROGA_RESIDENCIA: {
    code: '00756',
    concept: 'Prórroga de Residencia',
    amount: 25.60,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 2.4',
    paymentUrl: 'https://pagalo.pe'
  },
  CAMBIO_CALIDAD: {
    code: '00757',
    concept: 'Cambio de Calidad Migratoria',
    amount: 161.40,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 3.1',
    paymentUrl: 'https://pagalo.pe'
  },
  REGISTRO_BIOMETRICO: {
    code: '00758',
    concept: 'Registro y Emisión de Carné de Extranjería / CPP',
    amount: 49.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 3.3',
    paymentUrl: 'https://pagalo.pe'
  },
  PERMISO_VIAJAR: {
    code: '00675',
    concept: 'Permiso Especial para Viajar (Trámite en curso)',
    amount: 21.50,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 4.1',
    paymentUrl: 'https://pagalo.pe'
  },
  MOVIMIENTO_MIGRATORIO: {
    code: '00676',
    concept: 'Certificado de Movimiento Migratorio',
    amount: 18.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 5.2',
    paymentUrl: 'https://pagalo.pe'
  },
  FRACCIONAMIENTO_TRAMITE: {
    code: '00677',
    concept: 'Solicitud de Fraccionamiento de Multas',
    amount: 25.60,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 6.1',
    paymentUrl: 'https://pagalo.pe'
  }
};

export const OFFICIAL_PORTALS = {
  AGENCIA_DIGITAL: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
  CITAS_EN_LINEA: 'https://citasenlinea.migraciones.gob.pe/',
  PAGALO_PE: 'https://www.pagalo.pe/',
  CONSULTA_ESTADO_TRAMITE: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/consulta-tramite',
  SUNAT_CLAVE_SOL: 'https://www.sunat.gob.pe/cl-ti-itmrconsruc/FrameCriterioBusquedaWeb.jsp',
  MIGRACIONES_WEB: 'https://www.gob.pe/migraciones'
};
