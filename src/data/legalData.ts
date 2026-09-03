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
    concept: 'Expedición de Pasaporte Electrónico Ordinario (10 años / Menores)',
    amount: 120.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 1.1',
    paymentUrl: 'https://pagalo.pe'
  },
  PRORROGA_RESIDENCIA: {
    code: '00756',
    concept: 'Prórroga de Residencia (Anual)',
    amount: 25.60,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 2.4',
    paymentUrl: 'https://pagalo.pe'
  },
  CAMBIO_CALIDAD: {
    code: '00757',
    concept: 'Cambio de Calidad Migratoria (Residente / Especial)',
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
  PERMISO_TRABAJAR_FIRMAR: {
    code: '00753',
    concept: 'Permiso Especial para Trabajar / Firmar Contratos (Trámite en curso o Turista)',
    amount: 16.00,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 3.5',
    paymentUrl: 'https://pagalo.pe'
  },
  PERMISO_VIAJAR: {
    code: '00675',
    concept: 'Permiso Especial para Viajar fuera del Perú (Hasta 30 días con trámite en curso)',
    amount: 21.50,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 4.1',
    paymentUrl: 'https://pagalo.pe'
  },
  MOVIMIENTO_MIGRATORIO: {
    code: '00676',
    concept: 'Certificado de Movimiento Migratorio (Récord de Entradas y Salidas)',
    amount: 18.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 5.2',
    paymentUrl: 'https://pagalo.pe'
  },
  DUPLICADO_CARNE: {
    code: '00673',
    concept: 'Duplicado de Carné de Extranjería o CPP por Pérdida / Robo / Deterioro',
    amount: 49.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 3.4',
    paymentUrl: 'https://pagalo.pe'
  },
  MODIFICACION_DATOS: {
    code: '00754',
    concept: 'Actualización y Modificación de Datos de Extranjería (Domicilio, Estado Civil, Pasaporte)',
    amount: 20.20,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 3.6',
    paymentUrl: 'https://pagalo.pe'
  },
  NACIONALIZACION_MATRIMONIO: {
    code: '00759',
    concept: 'Nacionalización por Matrimonio con Peruano/a',
    amount: 113.80,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 7.1',
    paymentUrl: 'https://pagalo.pe'
  },
  NACIONALIZACION_NATURALIZACION: {
    code: '00760',
    concept: 'Nacionalización por Naturalización (2 años de residencia legal)',
    amount: 367.90,
    currency: 'PEN' as const,
    tupaItem: 'TUPA 7.2',
    paymentUrl: 'https://pagalo.pe'
  },
  FRACCIONAMIENTO_TRAMITE: {
    code: '00677',
    concept: 'Solicitud de Fraccionamiento de Multas y Deudas Migratorias',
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
  SUNAT_CLAVE_SOL: 'https://e-consultaruc.sunat.gob.pe/cl-ti-itoutconsruc/FrameCriterioBusquedaWeb.jsp',
  TAM_VIRTUAL: 'https://cel.migraciones.gob.pe/ConsultaTAMVirtual/',
  INTERPOL_CITAS: 'https://servicios.pnp.gob.pe:8443/citas_interpol/',
  MIGRACIONES_WEB: 'https://www.gob.pe/migraciones'
};
