import { Tramite } from '../types/tramites';
import { PAGALO_CODES, OFFICIAL_PORTALS } from './legalData';

export const TRAMITES_LIST: Tramite[] = [
  // ==========================================
  // 1. RESIDENCIA & CALIDADES MIGRATORIAS
  // ==========================================
  {
    id: 'prorroga-residencia',
    slug: 'prorroga-de-residencia',
    title: 'Prórroga de Residencia Anual (Extranjeros)',
    shortTitle: 'Prórroga Residencia',
    category: 'residencia',
    badge: '100% Online en Agencia Digital',
    iconName: 'Clock',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Aprobación automática o evaluación de hasta 30 días hábiles',
    legalBase: 'Artículo 63 del Reglamento del D.L. N° 1350 de Migraciones',
    overview: 'Trámite obligatorio anual para personas extranjeras con Calidad Migratoria Residente (Trabajador, Familiar de Residente, Estudiante, Religioso, etc.) que desean extender la vigencia de su residencia por un año adicional.',
    pagaloFee: PAGALO_CODES.PRORROGA_RESIDENCIA,
    importantWarnings: [
      'Debes solicitar la prórroga dentro de los 30 DÍAS CALENDARIO ANTES del vencimiento de tu residencia.',
      'Si realizas el trámite después del vencimiento, el sistema liquidará una multa diaria por no solicitar prórroga de residencia a tiempo.',
      'No debes registrar antecedentes policiales, judiciales ni penales vigentes en Perú.'
    ],
    requirements: [
      {
        id: 'pr-1',
        title: 'Carné de Extranjería vigente o documento de identidad',
        description: 'Número de Carné de Extranjería y estar en situación de residente regular.',
        mandatory: true
      },
      {
        id: 'pr-2',
        title: 'Constancia de Pago en Págalo.pe (Código 07566)',
        description: 'Pago de S/ 20.20 con el número de Carné de Extranjería del titular.',
        mandatory: true
      },
      {
        id: 'pr-3',
        title: 'Sustento según Calidad Migratoria',
        description: 'Trabajador Dependiente: Últimas 3 boletas de pago. Trabajador Independiente: Ficha RUC Activo/Habido, últimos 3 Recibos por Honorarios y Formulario 616. Familiar: Documento de identidad del familiar residente.',
        mandatory: true
      },
      {
        id: 'pr-4',
        title: 'Declaración Jurada de no tener antecedentes',
        description: 'Se suscribe digitalmente dentro de la plataforma de la Agencia Digital de Migraciones.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago del derecho de trámite (S/ 20.20)',
        shortDesc: 'Paga con el código 07566 en Págalo.pe.',
        fullInstruction: 'Accede a Págalo.pe, busca el código 07566 "Prórroga de Residencia" y efectúa el pago ingresando el número de tu Carné de Extranjería. Confirma que el monto sea S/ 20.20.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Verifica que el número de carné coincida exactamente.']
      },
      {
        stepNumber: 2,
        title: 'Ingreso a la Agencia Digital de Migraciones',
        shortDesc: 'Selecciona "Extranjero" e inicia sesión con tus datos.',
        fullInstruction: 'Ingresa al portal de la Agencia Digital. Escoge tipo de documento (Carné de Extranjería), digita tus datos personales y código de seguridad.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Usa un navegador en modo normal (Chrome/Firefox/Edge).']
      },
      {
        stepNumber: 3,
        title: 'Selección del trámite y Carga de Requisitos',
        shortDesc: 'Ruta: Prórroga de Residencia -> Ingresar Datos del Recibo.',
        fullInstruction: 'Ve al menú lateral izquierdo, haz clic en "PRÓRROGA DE RESIDENCIA", selecciona tu calidad migratoria, valida el código del recibo de pago y adjunta los documentos de sustento en formato PDF (máximo 5MB por archivo).',
        platform: 'Agencia Digital',
        tips: ['Todos los archivos deben ser PDF legibles sin contraseña.', 'Si eres independiente, adjunta tus últimos 3 RHEs con Reporte Tributario de SUNAT.']
      },
      {
        stepNumber: 4,
        title: 'Descarga de Constancia de Trámite',
        shortDesc: 'Descarga tu documento de trámite en curso.',
        fullInstruction: 'Al finalizar el envío exitoso, el sistema generará tu documento de Formulario F-007 y la Constancia de Trámite con número de expediente y código de verificación.',
        platform: 'Agencia Digital',
        tips: ['Guarda el PDF de la constancia. Este documento acredita tu regularidad mientras Migraciones emite la resolución.']
      }
    ],
    faqs: [
      {
        question: '¿Qué pasa si mi residencia ya venció ayer?',
        answer: 'Aún puedes solicitar la prórroga en la Agencia Digital, pero el sistema liquidará una multa por extemporaneidad que deberás pagar o fraccionar para que se emita tu resolución favorable.'
      },
      {
        question: '¿Cuánto demora la aprobación?',
        answer: 'En muchos casos con documentación completa y sin observaciones, la aprobación es automática o toma entre 5 a 30 días hábiles.'
      }
    ]
  },
  {
    id: 'cambio-calidad-especial',
    slug: 'cambio-calidad-especial-residente-cpp',
    title: 'Calidad Especial Residente (Paso de CPP a Carné de Extranjería)',
    shortTitle: 'CPP a Carné Residente',
    category: 'residencia',
    badge: 'Decreto Supremo N° 003-2023-IN',
    iconName: 'ShieldCheck',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Hasta 30 días hábiles',
    legalBase: 'D.S. N° 003-2023-IN y Resolución de Superintendencia N° 000109-2023-MIGRACIONES',
    overview: 'Procedimiento especial que permite a los titulares del Carné de Permiso Temporal de Permanencia (CPP) cambiar a la Calidad Migratoria Especial Residente para obtener el Carné de Extranjería Residente con vigencia renovable y acceso a pleno crédito bancario y empleo formal.',
    pagaloFee: PAGALO_CODES.CAMBIO_ESPECIAL,
    importantWarnings: [
      'Debes tener una permanencia mínima de seis (6) meses continuos con Carné CPP vigente.',
      'No haber permanecido fuera del Perú por más de 183 días continuos o acumulados en un período de 365 días.',
      'No contar con antecedentes policiales, penales ni judiciales en Perú ni en el extranjero.'
    ],
    requirements: [
      {
        id: 'ce-1',
        title: 'Carné CPP físico original y vigente',
        description: 'Tener como mínimo 6 meses de emisión de tu CPP.',
        mandatory: true
      },
      {
        id: 'ce-2',
        title: 'Constancia de Pago en Págalo.pe (Código 07568 - S/ 40.60)',
        description: 'Pago por derecho de trámite de Cambio de Calidad Migratoria.',
        mandatory: true
      },
      {
        id: 'ce-3',
        title: 'Declaración Jurada de Actividades Económicas',
        description: 'Formulario digital donde declaras si trabajas de forma dependiente, independiente o informal, con dirección del centro laboral o actividad comercial.',
        mandatory: true
      },
      {
        id: 'ce-4',
        title: 'Declaración Jurada de no tener antecedentes',
        description: 'Se completa electrónicamente en el formulario de la Agencia Digital.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago de la tasa de trámite (S/ 40.60)',
        shortDesc: 'Código 07568 en Págalo.pe, concepto especial residente.',
        fullInstruction: 'Paga en Págalo.pe o Banco de la Nación con el código 07568, eligiendo cambio a especial residente, e ingresa el número de tu CPP. Confirma que el monto sea S/ 40.60.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Guarda el comprobante de pago digital.']
      },
      {
        stepNumber: 2,
        title: 'Llenado de solicitud en la Agencia Digital',
        shortDesc: 'Módulo: Cambio de Calidad Migratoria -> Especial Residente.',
        fullInstruction: 'Ingresa a la Agencia Digital, escoge "Especial Residente", valida el recibo de pago, llena los datos socioeconómicos y adjunta tu documento de identidad escaneado.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Verifica que tu correo y teléfono estén activos; allí te citarán para la biometría.']
      },
      {
        stepNumber: 3,
        title: 'Cita Biométrica y Huellas',
        shortDesc: 'Asiste a la sede para la toma de fotografía y huellas.',
        fullInstruction: 'Una vez admitido el trámite, agenda cita para captura biométrica en la sede de Migraciones más cercana.',
        platform: 'Presencial',
        tips: ['Presenta tu CPP original y constancia de cita impresa.']
      },
      {
        stepNumber: 4,
        title: 'Emisión y Entrega de Carné de Extranjería',
        shortDesc: 'Recoge tu nuevo Carné de Extranjería de Residente.',
        fullInstruction: 'Tras la aprobación de la resolución, acude a recoger tu carné físico.',
        platform: 'Presencial',
        tips: ['Revisa la vigencia de residencia otorgada en la constancia de entrega.']
      }
    ],
    faqs: [
      {
        question: '¿Puedo viajar al exterior con la Calidad Especial Residente?',
        answer: 'Sí. Como residente puedes salir del país hasta por un máximo de 183 días calendario continuos en un año sin perder tu residencia.'
      }
    ]
  },
  {
    id: 'cambio-calidad-trabajador',
    slug: 'cambio-calidad-trabajador-residente',
    title: 'Cambio de Calidad Migratoria: Trabajador Residente',
    shortTitle: 'Trabajador Residente',
    category: 'residencia',
    badge: 'Dependiente / Independiente',
    iconName: 'Briefcase',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Hasta 30 días hábiles',
    legalBase: 'Artículos 53 y 54 del Reglamento del D.L. N° 1350',
    overview: 'Para personas extranjeras contratadas por una empresa en Perú bajo planilla (dependiente) o que prestan servicios profesionales con RUC (independiente). Requiere contrato formal y verificación de RUC de la empresa contratante en SUNAT.',
    pagaloFee: PAGALO_CODES.CAMBIO_CALIDAD,
    importantWarnings: [
      'La empresa empleadora o contratante DEBE contar con RUC en estado ACTIVO y condición de domicilio HABIDO ante la SUNAT.',
      'El contrato de trabajo debe tener una duración mínima de un (1) año.',
      'Requiere Ficha de Canje Internacional INTERPOL emitida por la PNP.'
    ],
    requirements: [
      {
        id: 'ct-1',
        title: 'Pago de la tasa de trámite (Código 07568 - S/ 161.40)',
        description: 'Voucher de Págalo.pe con el documento del solicitante.',
        mandatory: true
      },
      {
        id: 'ct-2',
        title: 'Ficha de Canje Internacional INTERPOL',
        description: 'Ficha vigente emitida en Lima (Monterrico) o sedes departamentales.',
        mandatory: true
      },
      {
        id: 'ct-3',
        title: 'Contrato de Trabajo / Locación de Servicios',
        description: 'Dependiente: Contrato laboral con cláusulas especiales para extranjeros registrado en el MINTRA. Independiente: Contrato de locación de servicios por 1 año, RUC activo y 3 últimos RHEs emitidos.',
        mandatory: true
      },
      {
        id: 'ct-4',
        title: 'Ficha RUC de la empresa (Activo y Habido)',
        description: 'Reporte Tributario de SUNAT que acredite capacidad operativa y solvencia de la empresa.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Trámite de Ficha INTERPOL',
        shortDesc: 'Paga la tasa policial (Cód. 08141) y agenda cita en INTERPOL.',
        fullInstruction: 'Paga en Banco de la Nación o Págalo.pe la tasa de Ficha de Canje Internacional (Cód. 08141), revisa la guía oficial en gob.pe y reserva cita presencial en INTERPOL PNP.',
        platform: 'INTERPOL',
        directLink: OFFICIAL_PORTALS.INTERPOL_CITAS,
        tips: ['Lleva pasaporte original, copia de cédula y 2 fotos pasaporte.']
      },
      {
        stepNumber: 2,
        title: 'Pago del derecho de trámite en Págalo.pe (S/ 161.40)',
        shortDesc: 'Código 07568.',
        fullInstruction: 'Efectúa el pago con tu documento en Págalo.pe.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Conserva el comprobante digital en PDF.']
      },
      {
        stepNumber: 3,
        title: 'Ingreso del expediente en Agencia Digital',
        shortDesc: 'Adjunta el contrato de trabajo visado y sustento tributario.',
        fullInstruction: 'Accede a la Agencia Digital -> Cambio de Calidad Migratoria -> Trabajador. Ingresa el Formulario F-004 y adjunta los archivos PDF.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Valida antes el RUC de tu empresa en nuestro Validador RUC para evitar observaciones.']
      },
      {
        stepNumber: 4,
        title: 'Toma Biométrica y Emisión de Carné',
        shortDesc: 'Asiste a la cita de registro fotográfico.',
        fullInstruction: 'Al emitirse la resolución favorable, acude a la toma de datos biométricos para imprimir tu Carné de Extranjería.',
        platform: 'Presencial',
        tips: ['Revisa la fecha de vencimiento de tu carné y agenda tu prórroga para el año siguiente.']
      }
    ],
    faqs: [
      {
        question: '¿Qué porcentaje de personal extranjero puede tener una empresa en Perú?',
        answer: 'Por ley laboral general, los trabajadores extranjeros no pueden superar el 20% del número total de trabajadores, ni sus remuneraciones superar el 30% del total de la planilla, salvo excepciones de cónyuges peruanos o personal técnico especializado.'
      }
    ]
  },
  {
    id: 'cambio-calidad-familiar',
    slug: 'cambio-calidad-familiar-residente-peruano',
    title: 'Cambio de Calidad Migratoria: Familiar de Residente / Familiar de Peruano',
    shortTitle: 'Familiar de Peruano/Residente',
    category: 'residencia',
    badge: 'Vínculo Familiar',
    iconName: 'Users',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Hasta 30 días hábiles',
    legalBase: 'Artículos 56 y 57 del Reglamento del D.L. N° 1350',
    overview: 'Aplica para personas extranjeras casadas con peruanos(as), o hijos(as) menores/mayores dependientes y padres de personas de nacionalidad peruana o extranjera con residencia legal en el país.',
    pagaloFee: PAGALO_CODES.CAMBIO_CALIDAD,
    importantWarnings: [
      'Si el matrimonio se celebró en el extranjero, el acta debe estar inscrita en el Consulado Peruano o RENIEC, o debidamente apostillada y traducida.',
      'Si el cónyuge o familiar es peruano, debe acompañar copia del DNI vigente sin multas electorales.',
      'Requiere Ficha de Canje INTERPOL para mayores de 18 años.'
    ],
    requirements: [
      {
        id: 'cf-1',
        title: 'Pago por derecho de trámite (Código 07568 - S/ 161.40)',
        description: 'Voucher de Págalo.pe con el documento del solicitante.',
        mandatory: true
      },
      {
        id: 'cf-2',
        title: 'Partida o Acta de Matrimonio / Nacimiento',
        description: 'Matrimonio en Perú: Copia certificada de RENIEC con antigüedad no mayor a 90 días. Matrimonio en el exterior: Acta apostillada o legalizada.',
        mandatory: true
      },
      {
        id: 'cf-3',
        title: 'DNI del familiar peruano / Carné de Extranjería del familiar residente',
        description: 'Copia del DNI vigente del cónyuge/hijo/padre peruano.',
        mandatory: true
      },
      {
        id: 'cf-4',
        title: 'Ficha de Canje Internacional INTERPOL',
        description: 'Para mayores de edad, emitida por la PNP.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Obtención de Acta de Matrimonio / Nacimiento RENIEC',
        shortDesc: 'Tramita la copia certificada en la plataforma de RENIEC.',
        fullInstruction: 'Obtén la copia certificada digital o física del acta de matrimonio o nacimiento en RENIEC o Municipalidad.',
        platform: 'Notaría / RENIEC',
        tips: ['Verifica que la fecha de expedición no supere los 3 meses.']
      },
      {
        stepNumber: 2,
        title: 'Ficha INTERPOL y Pago en Págalo.pe',
        shortDesc: 'Gestiona la cita policial y paga el código 07568 (S/ 161.40).',
        fullInstruction: 'Completa la cita en INTERPOL y efectúa el pago de la tasa en Págalo.pe.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Guarda los archivos en formato PDF.']
      },
      {
        stepNumber: 3,
        title: 'Presentación en la Agencia Digital',
        shortDesc: 'Selecciona "Familiar de Peruano" o "Familiar de Residente".',
        fullInstruction: 'Ingresa a la Agencia Digital de Migraciones, completa el formulario F-004 y adjunta el sustento familiar y de solvencia.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Revisa que los nombres en el acta coincidan exactamente con el pasaporte.']
      },
      {
        stepNumber: 4,
        title: 'Aprobación y Carné de Extranjería',
        shortDesc: 'Registro biométrico y entrega de carné.',
        fullInstruction: 'Acude a tu cita biométrica para recoger tu Carné de Extranjería con calidad migratoria familiar.',
        platform: 'Presencial',
        tips: ['Esta calidad migratoria te permite trabajar libremente en el Perú sin necesidad de contratos con cupos de extranjeros.']
      }
    ],
    faqs: [
      {
        question: '¿Con la calidad Familiar de Peruano puedo trabajar legalmente?',
        answer: 'Sí. La Calidad Migratoria Familiar de Peruano te otorga derecho pleno al trabajo dependiente e independiente sin restricciones de cuotas de extranjeros ante el Ministerio de Trabajo.'
      }
    ]
  },
  {
    id: 'permiso-trabajar-firmar',
    slug: 'permiso-especial-trabajar-firmar-contratos',
    title: 'Permiso Especial para Firmar Documentos',
    shortTitle: 'Permiso para Firmar',
    category: 'residencia',
    badge: 'Gratuito',
    iconName: 'FileSignature',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Hasta 5 días hábiles',
    legalBase: 'TUPA Migraciones — Permiso especial para suscribir documentos',
    overview: 'Autoriza a la persona extranjera con calidad temporal (por ejemplo turista o estudiante) a firmar documentos comerciales, financieros, privados o públicos. No autoriza trabajar ni realizar actividades que generen renta.',
    pagaloFee: PAGALO_CODES.PERMISO_TRABAJAR_FIRMAR,
    importantWarnings: [
      'Este permiso no autoriza actividades generadoras de renta como dependiente o independiente.',
      'El TUPA lo califica como gratuito. No pagues un código de multa creyendo que es la tasa de este permiso.',
      'Plazo de atención publicado: hasta 5 días hábiles.'
    ],
    requirements: [
      {
        id: 'pt-1',
        title: 'Formulario de autorizaciones y permisos',
        description: 'El trámite es gratuito. No hay tasa que pagar en Págalo.pe.',
        mandatory: true
      },
      {
        id: 'pt-2',
        title: 'Pasaporte vigente y sello de ingreso regular (TAM)',
        description: 'Encontrarse dentro del plazo de permanencia regular otorgado.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Solicitud gratuita en la Agencia Digital',
        shortDesc: 'Permiso para firmar contratos, sin pago de tasa.',
        fullInstruction: 'Entra a la Agencia Digital, elige Permiso para firmar contratos, completa el formulario y adjunta el PDF. No existe un código de pago para este permiso.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['El pago se valida al instante en la plataforma.']
      },
      {
        stepNumber: 2,
        title: 'Solicitud en Agencia Digital',
        shortDesc: 'Módulo: Permisos -> Permiso Especial para Firmar Contratos.',
        fullInstruction: 'Accede a la Agencia Digital, valida el recibo de pago y genera tu constancia electrónica con código de verificación QR.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Imprime la constancia para presentarla al Notario o a tu empleador.']
      }
    ],
    faqs: [
      {
        question: '¿Por qué me piden este permiso en la notaría?',
        answer: 'Los notarios y bancos en Perú están obligados por ley a exigir este permiso antes de permitir que un extranjero en calidad temporal firme escrituras públicas o contratos.'
      }
    ]
  },
  {
    id: 'cancelacion-residencia',
    slug: 'cancelacion-residencia-salida-definitiva',
    title: 'Cancelación de Residencia & Salida Definitiva del País',
    shortTitle: 'Cancelación de Residencia',
    category: 'residencia',
    badge: 'Trámite Presencial / Digital',
    iconName: 'LogOut',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Mismo día / 5 días hábiles',
    legalBase: 'Artículo 64 del Reglamento del D.L. N° 1350',
    overview: 'Para residentes extranjeros que deciden cesar su residencia en el Perú de forma definitiva. Permite devolver el Carné de Extranjería formalmente, evitar la generación de multas tributarias/migratorias y obtener la constancia de baja migratoria.',
    requirements: [
      {
        id: 'cr-1',
        title: 'Carné de Extranjería original físico',
        description: 'Entrega física del carné en mesa de partes o puesto de control fronterizo.',
        mandatory: true
      },
      {
        id: 'cr-2',
        title: 'Formulario F-007 de Salida Definitiva',
        description: 'Llenado y suscrito indicando fecha de viaje.',
        mandatory: true
      },
      {
        id: 'cr-3',
        title: 'Boleto o pasaje de salida del país',
        description: 'Ticket aéreo o terrestre internacional confirmado.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Presentación de solicitud de cancelación',
        shortDesc: 'Vía Agencia Digital (Mesa de Partes) o Jefatura Zonal.',
        fullInstruction: 'Ingresa tu solicitud indicando tu fecha programada de salida y adjunta tu boleto internacional.',
        platform: 'Agencia Digital',
        tips: ['Realiza este trámite 1 a 2 semanas antes de tu viaje.']
      },
      {
        stepNumber: 2,
        title: 'Entrega del Carné de Extranjería',
        shortDesc: 'En la sede de Migraciones o en el Control Fronterizo del Aeropuerto.',
        fullInstruction: 'Al momento de salir del país por el control migratorio, entrega tu Carné de Extranjería al inspector para registrar la baja definitiva.',
        platform: 'Presencial',
        tips: ['Pide tu constancia de entrega de carné para tus trámites tributarios en SUNAT.']
      }
    ],
    faqs: [
      {
        question: '¿Qué pasa si me voy sin cancelar la residencia?',
        answer: 'Si permaneces fuera de Perú más de 183 días continuos, tu residencia caducará automáticamente, pero podrían generarse pendientes tributarios ante SUNAT si no diste de baja tu RUC.'
      }
    ],
    importantWarnings: [
      'Confirma los requisitos y plazos vigentes directamente con Migraciones antes de viajar.'
    ]
  },

  // ==========================================
  // 2. PASAPORTES & DOCUMENTOS DE VIAJE
  // ==========================================
  {
    id: 'pasaporte-mayores',
    slug: 'pasaporte-electronico-mayores-edad',
    title: 'Pasaporte Electrónico para Mayores de Edad (Vigencia 10 Años)',
    shortTitle: 'Pasaporte Mayores',
    category: 'pasaporte',
    badge: 'Vigencia de 10 Años',
    iconName: 'BookOpen',
    targetAudience: 'Peruanos',
    estimatedDuration: 'Mismo día de la cita (aprox. 1 hora)',
    legalBase: 'Ley N° 31678 y TUPA Migraciones',
    overview: 'Guía completa para la expedición o renovación del Pasaporte Electrónico Ordinario con nueva vigencia de 10 años para ciudadanos peruanos mayores de 18 años.',
    pagaloFee: PAGALO_CODES.PASAPORTE_ELECTRONICO,
    importantWarnings: [
      'Tu DNI debe estar vigente y no registrar multas electorales pendientes en el Jurado Nacional de Elecciones (JNE).',
      'No se permiten lentes de contacto de color, piercings faciales ni prendas de color blanco para la foto biométrica.',
      'Si tienes el pasaporte anterior, debes llevarlo para su anulación o presentar denuncia policial por pérdida.'
    ],
    requirements: [
      {
        id: 'pmy-1',
        title: 'DNI físico original y vigente',
        description: 'Sin multas electorales pendientes en el JNE.',
        mandatory: true
      },
      {
        id: 'pmy-2',
        title: 'Comprobante de Pago en Págalo.pe (Código 01810 - S/ 120.90)',
        description: 'Pago de la tasa con el número de DNI del solicitante.',
        mandatory: true
      },
      {
        id: 'pmy-3',
        title: 'Constancia de Cita Electrónica',
        description: 'Descargada de citaspasaporte.migraciones.gob.pe.',
        mandatory: true
      },
      {
        id: 'pmy-4',
        title: 'Pasaporte anterior (Solo si es renovación)',
        description: 'Para ser anulado físicamente en ventanilla.',
        mandatory: false
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago de la tasa oficial (S/ 120.90)',
        shortDesc: 'Paga con el código 01810 en Págalo.pe.',
        fullInstruction: 'Accede a Págalo.pe, selecciona "MIGRACIONES" -> Código 01810 e ingresa tu DNI.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Puedes pagar con tarjeta de crédito, débito o Yape.']
      },
      {
        stepNumber: 2,
        title: 'Reserva de Cita en Línea',
        shortDesc: 'Cupos habilitados diariamente a las 8:00 AM y 2:00 PM.',
        fullInstruction: 'Ingresa a citaspasaporte.migraciones.gob.pe, digita tu DNI y los datos del voucher de pago.',
        platform: 'Agencia Digital',
        directLink: OFFICIAL_PORTALS.CITAS_EN_LINEA,
        tips: ['Sé puntual a las 8:00 AM o 2:00 PM para encontrar cupos en Breña o sedes MAC.']
      },
      {
        stepNumber: 3,
        title: 'Toma Biométrica en Sede',
        shortDesc: 'Foto digital, huellas dactilares y firma electrónica.',
        fullInstruction: 'Preséntate con 15 minutos de anticipación en la sede asignada.',
        platform: 'Presencial',
        tips: ['Evita ropa blanca y lleva tu DNI original.']
      },
      {
        stepNumber: 4,
        title: 'Entrega Inmediata del Pasaporte',
        shortDesc: 'Recepción del pasaporte con chip biométrico.',
        fullInstruction: 'Espera el llamado en la sala de entregas (aprox. 30 a 60 min) y firma la conformidad.',
        platform: 'Presencial',
        tips: ['Verifica minuciosamente tus datos en la página de policarbonato.']
      }
    ],
    faqs: [
      {
        question: '¿Los pasaportes emitidos anteriormente siguen vigentes 5 años?',
        answer: 'Sí. Los pasaportes emitidos antes de la nueva ley mantienen su vigencia de 5 años hasta la fecha impresa. Al vencer o renovarse, se emitirá el nuevo de 10 años.'
      }
    ]
  },
  {
    id: 'pasaporte-menores',
    slug: 'pasaporte-electronico-menores',
    title: 'Pasaporte Electrónico para Menores de Edad',
    shortTitle: 'Pasaporte Menores',
    category: 'pasaporte',
    badge: 'Presencial con Cita',
    iconName: 'Baby',
    targetAudience: 'Peruanos',
    estimatedDuration: 'Mismo día de la cita (aprox. 1 a 2 horas)',
    legalBase: 'D.L. N° 1350 y TUPA Migraciones',
    overview: 'Expedición de pasaporte ordinario electrónico a niños y adolescentes menores de 18 años de nacionalidad peruana. Obligatoria la presencia del menor y al menos uno de los progenitores.',
    pagaloFee: PAGALO_CODES.PASAPORTE_ELECTRONICO,
    importantWarnings: [
      'La emisión del pasaporte NO reemplaza la Autorización de Viaje Notarial para salir del país.',
      'El DNI del menor y de los padres debe estar vigente.',
      'Si el padre o madre es extranjero, debe presentar su Pasaporte o Carné de Extranjería vigente.'
    ],
    requirements: [
      {
        id: 'pm-1',
        title: 'Presencia física del menor de edad',
        description: 'Obligatoria para la captura de fotografía, huellas y firma.',
        mandatory: true
      },
      {
        id: 'pm-2',
        title: 'DNI físico del menor de edad (Vigente)',
        description: 'DNI original en buen estado.',
        mandatory: true
      },
      {
        id: 'pm-3',
        title: 'DNI del padre o madre acompañante (Vigente)',
        description: 'Sin multas electorales pendientes.',
        mandatory: true
      },
      {
        id: 'pm-4',
        title: 'Constancia de Pago en Págalo.pe (Código 01810 - S/ 120.90)',
        description: 'Pagado con el número de DNI del MENOR.',
        mandatory: true
      },
      {
        id: 'pm-5',
        title: 'Constancia de Cita Electrónica Impresa',
        description: 'Generada en citaspasaporte.migraciones.gob.pe.',
        mandatory: true
      },
      {
        id: 'pm-6',
        title: 'Poder Notarial (Si acude un apoderado)',
        description: 'Poder Especial Notarial si ninguno de los padres puede acudir.',
        mandatory: false
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago del derecho de trámite (S/ 120.90)',
        shortDesc: 'Paga con el DNI del menor en Págalo.pe.',
        fullInstruction: 'Busca el código 01810 en Págalo.pe e ingresa el DNI del menor.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Verifica que el número sea del niño/a.']
      },
      {
        stepNumber: 2,
        title: 'Reserva de Cita en Línea',
        shortDesc: 'Selecciona sede y horario.',
        fullInstruction: 'Ingresa al sistema de citas de Migraciones con los datos del menor.',
        platform: 'Agencia Digital',
        directLink: OFFICIAL_PORTALS.CITAS_EN_LINEA,
        tips: ['Las citas se abren a las 8am y 2pm.']
      },
      {
        stepNumber: 3,
        title: 'Toma Biométrica y Entrega',
        shortDesc: 'Asiste con el menor y recoge el pasaporte.',
        fullInstruction: 'Acude a la sede asignada con los originales y recibe el pasaporte el mismo día.',
        platform: 'Presencial',
        tips: ['Revisa los datos impresos antes de retirarte.']
      }
    ],
    faqs: [
      {
        question: '¿Qué vigencia tiene el pasaporte para menores?',
        answer: 'De 0 a 11 años: 3 años de vigencia. De 12 a 17 años: 5 años de vigencia.'
      }
    ]
  },
  {
    id: 'pasaporte-urgencia',
    slug: 'pasaporte-urgencia-emergencia-vuelos',
    title: 'Pasaporte de Urgencia / Emergencia (Vuelos < 48 Horas)',
    shortTitle: 'Pasaporte Urgencia (48h)',
    category: 'pasaporte',
    badge: 'Atención Sin Cita',
    iconName: 'Zap',
    targetAudience: 'Peruanos',
    estimatedDuration: '1 a 2 horas (Inmediato)',
    legalBase: 'Directiva de Atención de Pasaportes de Emergencia - Migraciones Perú',
    overview: 'Para ciudadanos peruanos con vuelos internacionales programados dentro de las próximas 48 horas hábiles que no cuentan con pasaporte o lo tienen vencido / deteriorado.',
    pagaloFee: PAGALO_CODES.PASAPORTE_ELECTRONICO,
    importantWarnings: [
      'Debes presentar la tarjeta de embarque (Boarding Pass) o el boleto aéreo internacional pagado y confirmado con salida dentro de las 48 horas.',
      'Sedes habilitadas: Aeropuerto Internacional Jorge Chávez (Atención 24/7 ininterrumpida) y Sede Central Breña (Horario de oficina).',
      'No aplica para viajes por tierra si no se cuenta con pasaje terrestre internacional emitido por empresa autorizada.'
    ],
    requirements: [
      {
        id: 'pu-1',
        title: 'Boleto Aéreo Internacional confirmado (< 48 horas)',
        description: 'Con fecha de salida dentro de las siguientes 48 horas hábiles.',
        mandatory: true
      },
      {
        id: 'pu-2',
        title: 'DNI original físico y vigente',
        description: 'Sin multas electorales pendientes.',
        mandatory: true
      },
      {
        id: 'pu-3',
        title: 'Constancia de Pago en Págalo.pe (Código 01810 - S/ 120.90)',
        description: 'Pagado en Págalo.pe o Banco de la Nación.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago de la tasa de pasaporte (S/ 120.90)',
        shortDesc: 'Código 01810 en Págalo.pe.',
        fullInstruction: 'Paga en Págalo.pe con tu número de DNI.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Puedes pagar desde tu celular mientras te diriges al aeropuerto o a Breña.']
      },
      {
        stepNumber: 2,
        title: 'Presentación en la sede (Sin Cita)',
        shortDesc: 'Aeropuerto Jorge Chávez (Piso 2) o Breña.',
        fullInstruction: 'Acude al módulo de pasaportes de urgencia con tu boleto aéreo en mano.',
        platform: 'Presencial',
        tips: ['En el aeropuerto, acude con al menos 4 horas de anticipación a tu vuelo.']
      },
      {
        stepNumber: 3,
        title: 'Captura Biométrica y Emisión',
        shortDesc: 'Foto y entrega en 45 minutos.',
        fullInstruction: 'Pasa a la cabina fotográfica y espera la impresión de tu documento.',
        platform: 'Presencial',
        tips: ['Verifica que tu pasaporte esté impreso correctamente antes de dirigirte a la sala de embarque.']
      }
    ],
    faqs: [
      {
        question: '¿Puedo sacar pasaporte de urgencia a las 2 AM en el aeropuerto?',
        answer: 'Sí. La oficina de Migraciones del Aeropuerto Jorge Chávez atiende las 24 horas. Para pasaporte de urgencia presenta el boleto internacional confirmado con salida dentro de las 48 horas.'
      }
    ]
  },
  {
    id: 'autorizacion-viaje-menores',
    slug: 'autorizacion-notarial-viaje-menores',
    title: 'Autorización Notarial de Viaje para Menores al Exterior',
    shortTitle: 'Autorización Viaje Menores',
    category: 'pasaporte',
    badge: 'Requisito Notarial / Consular',
    iconName: 'FileCheck2',
    targetAudience: 'Ambos',
    estimatedDuration: '1 a 2 días hábiles en notaría',
    legalBase: 'Ley N° 27337 (Código de los Niños y Adolescentes) y D.L. N° 1350',
    overview: 'Documento legal indispensable exigido por Migraciones en el control de salida del país para niños y adolescentes peruanos o extranjeros residentes que viajen solos o acompañados por solo uno de sus progenitores.',
    importantWarnings: [
      'Si el menor viaja con ambos padres presentes, NO se requiere autorización de viaje.',
      'Si viaja solo o con uno de los padres, se requiere la autorización notarial expresa del progenitor que no viaja.',
      'Si uno de los padres ha fallecido, se debe presentar el Acta de Defunción original.',
      'Si el progenitor se encuentra en el extranjero, la autorización debe emitirse en el Consulado Peruano correspondiente.'
    ],
    requirements: [
      {
        id: 'av-1',
        title: 'Partida de Nacimiento del menor (Original y copia)',
        description: 'Emitida por RENIEC con antigüedad no mayor a 90 días.',
        mandatory: true
      },
      {
        id: 'av-2',
        title: 'DNI / Carné de Extranjería del menor y de los padres',
        description: 'Documentos originales vigentes.',
        mandatory: true
      },
      {
        id: 'av-3',
        title: 'Datos del viaje (Destino, aerolínea, fechas y acompañante)',
        description: 'Información exacta del itinerario de viaje.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Acudir a cualquier Notaría Pública en Perú',
        shortDesc: 'Concurrencia del padre/madre que autoriza el viaje.',
        fullInstruction: 'Presentar la partida de nacimiento y documentos de identidad ante el Notario.',
        platform: 'Notaría / RENIEC',
        tips: ['El trámite notarial toma generalmente de 1 a 2 horas.']
      },
      {
        stepNumber: 2,
        title: 'Presentación en el Control Migratorio de Salida',
        shortDesc: 'Entrega del documento original al inspector de Migraciones.',
        fullInstruction: 'Al momento de pasar el control migratorio en el aeropuerto o frontera, entrega el documento notarial original junto con el pasaporte y la tarjeta de embarque.',
        platform: 'Presencial',
        tips: ['Lleva 2 copias adicionales del permiso notarial por si la aerolínea solicita una copia.']
      }
    ],
    faqs: [
      {
        question: '¿Qué vigencia tiene la autorización notarial de viaje?',
        answer: 'Tiene una vigencia máxima de noventa (90) días calendario para una única salida del país.'
      }
    ]
  },

  // ==========================================
  // 3. BIOMETRÍA & CARNÉS
  // ==========================================
  {
    id: 'registro-biometrico',
    slug: 'registro-biometrico-citas',
    title: 'Registro Biométrico & Citas de Emisión de Carné',
    shortTitle: 'Registro Biométrico',
    category: 'biometrico',
    badge: 'Cita Presencial',
    iconName: 'Fingerprint',
    targetAudience: 'Extranjeros',
    estimatedDuration: '30 a 45 minutos en sede',
    legalBase: 'Resolución de Superintendencia N° 000109-2023-MIGRACIONES',
    overview: 'Paso obligatorio para la captura de huellas dactilares, fotografía de alta resolución y firma digital previo a la emisión e impresión del Carné de Extranjería o CPP.',
    pagaloFee: PAGALO_CODES.REGISTRO_BIOMETRICO,
    importantWarnings: [
      'Debes llegar con 15 a 20 minutos de anticipación con tu cita impresa.',
      'No usar maquillaje excesivo ni peinados que cubran la frente o las orejas.',
      'Presentar tu documento de identidad original.'
    ],
    requirements: [
      {
        id: 'rb-1',
        title: 'Constancia de Cita de Registro Biométrico (Impresa)',
        description: 'Descargada de la Agencia Digital con código QR legible.',
        mandatory: true
      },
      {
        id: 'rb-2',
        title: 'Documento de Identidad Original',
        description: 'Pasaporte original, CPP o documento con el que ingresaste al país.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Generación de Cita Biometría',
        shortDesc: 'Ingresa con tu número de expediente a la Agencia Digital.',
        fullInstruction: 'Accede a la Agencia Digital -> Citas en Línea -> Registro Biométrico.',
        platform: 'Agencia Digital',
        directLink: OFFICIAL_PORTALS.AGENCIA_DIGITAL,
        tips: ['Guarda el PDF con el código de barras y QR.']
      },
      {
        stepNumber: 2,
        title: 'Toma Biométrica en Sede',
        shortDesc: 'Captura de 10 huellas, foto frontal y firma.',
        fullInstruction: 'El operador registrará tus datos en el sistema nacional de extranjería.',
        platform: 'Presencial',
        tips: ['Verifica en la pantalla que tu nombre esté escrito sin errores.']
      },
      {
        stepNumber: 3,
        title: 'Recojo del Carné Físico',
        shortDesc: 'En promedio 5 a 15 días hábiles tras la cita.',
        fullInstruction: 'Consulta el estado de tu carné y acude a recogerlo.',
        platform: 'Presencial',
        tips: ['El titular debe acudir personalmente con su constancia de trámite.']
      }
    ],
    faqs: [
      {
        question: '¿Puedo reprogramar mi cita biométrica?',
        answer: 'Sí, a través de la Agencia Digital hasta 48 horas antes de la fecha programada.'
      }
    ]
  },
  {
    id: 'duplicado-carne',
    slug: 'duplicado-carne-extranjeria-cpp',
    title: 'Duplicado de Carné de Extranjería o CPP por Pérdida / Robo',
    shortTitle: 'Duplicado de Carné',
    category: 'biometrico',
    badge: 'Trámite Digital',
    iconName: 'Copy',
    targetAudience: 'Extranjeros',
    estimatedDuration: '5 a 10 días hábiles',
    legalBase: 'D.L. N° 1350 y TUPA Migraciones',
    overview: 'Emisión de un nuevo carné físico en caso de pérdida, sustracción, deterioro o destrucción del Carné de Extranjería o Carné CPP original.',
    pagaloFee: PAGALO_CODES.DUPLICADO_CARNE,
    importantWarnings: [
      'Si fue por robo o pérdida, debes realizar previamente la Denuncia Policial Digital o presencial en la PNP.',
      'El duplicado conserva la misma fecha de vencimiento que el documento original.'
    ],
    requirements: [
      {
        id: 'dc-1',
        title: 'Pago de la tasa de duplicado (Código 07561 - S/ 20.20)',
        description: 'Pagado en Págalo.pe con el número de carné.',
        mandatory: true
      },
      {
        id: 'dc-2',
        title: 'Denuncia Policial por Pérdida / Robo',
        description: 'Denuncia Policial Digital de la PNP o comisaría local.',
        mandatory: true
      },
      {
        id: 'dc-3',
        title: 'Copia del documento de identidad',
        description: 'Pasaporte o copia del carné anterior si la tuviera.',
        mandatory: false
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Realizar la denuncia policial',
        shortDesc: 'Obtén la denuncia digital en la web de la Policía Nacional.',
        fullInstruction: 'Ingresa a la plataforma de Denuncia Policial Digital de la PNP y descarga el documento PDF.',
        platform: 'Presencial',
        tips: ['El trámite de denuncia policial digital es rápido y gratuito.']
      },
      {
        stepNumber: 2,
        title: 'Pago en Págalo.pe (S/ 20.20)',
        shortDesc: 'Código 07561, concepto duplicado de carné.',
        fullInstruction: 'Paga la tasa con tu número de documento.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Guarda el comprobante de pago.']
      },
      {
        stepNumber: 3,
        title: 'Ingreso en la Agencia Digital',
        shortDesc: 'Módulo: Duplicado de Carné.',
        fullInstruction: 'Llena el formulario digital, adjunta la denuncia policial en PDF y agenda cita para el recojo del nuevo plástico.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Recibirás un correo cuando el plástico esté impreso y listo para recojo.']
      }
    ],
    faqs: [
      {
        question: '¿Mi número de Carné de Extranjería cambia con el duplicado?',
        answer: 'No. El número de Carné de Extranjería es único e invariable para toda tu vida en el Perú.'
      }
    ]
  },
  {
    id: 'modificacion-datos',
    slug: 'actualizacion-modificacion-datos-extranjeria',
    title: 'Actualización y Modificación de Datos de Extranjería',
    shortTitle: 'Actualización de Datos',
    category: 'biometrico',
    badge: 'Obligación Legal',
    iconName: 'RefreshCw',
    targetAudience: 'Extranjeros',
    estimatedDuration: '3 a 7 días hábiles',
    legalBase: 'Artículo 65 del Reglamento del D.L. N° 1350',
    overview: 'Procedimiento obligatorio para registrar cambios de domicilio, estado civil, nuevo número de pasaporte, profesión o actividad económica ante la Superintendencia Nacional de Migraciones.',
    pagaloFee: PAGALO_CODES.MODIFICACION_DATOS,
    importantWarnings: [
      'Todo cambio de domicilio o estado civil debe informarse a Migraciones dentro de los 30 DÍAS CALENDARIO de ocurrido el cambio.',
      'No informar cambios a tiempo puede acarrear multas administrativas.'
    ],
    requirements: [
      {
        id: 'md-1',
        title: 'Pago por modificación de datos (Código 07561 - S/ 20.20)',
        description: 'Voucher de Págalo.pe con el número de Carné de Extranjería.',
        mandatory: true
      },
      {
        id: 'md-2',
        title: 'Documento que sustenta el cambio',
        description: 'Cambio de domicilio: Recibo de servicios (luz/agua). Cambio de estado civil: Partida de matrimonio / divorcio. Nuevo pasaporte: Copia del nuevo pasaporte.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago de la tasa en Págalo.pe (S/ 20.20)',
        shortDesc: 'Código 07561. Con emisión de documento son S/ 20.20; sin emisión, S/ 5.00.',
        fullInstruction: 'Paga con el número de tu carné en Págalo.pe.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Verifica el monto exacto.']
      },
      {
        stepNumber: 2,
        title: 'Solicitud en Agencia Digital',
        shortDesc: 'Módulo: Modificación de Datos.',
        fullInstruction: 'Ingresa a la Agencia Digital, valida el pago y adjunta el documento de sustento en PDF.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Al aprobarse, podrás descargar tu Constancia de Datos Actualizados.']
      }
    ],
    faqs: [
      {
        question: '¿Necesito cambiar el plástico del carné si cambié de domicilio?',
        answer: 'No es obligatorio cambiar el plástico salvo que desees que el nuevo dato figure impreso en el reverso; el cambio queda registrado electrónicamente en la base de datos de Migraciones.'
      }
    ]
  },

  // ==========================================
  // 4. VIAJES & CERTIFICADOS
  // ==========================================
  {
    id: 'permiso-viajar',
    slug: 'permiso-especial-viajar-tramite-curso',
    title: 'Permiso Especial para Viajar fuera del Perú (Trámite en curso)',
    shortTitle: 'Permiso para Salir del País',
    category: 'viajes',
    badge: 'Máximo 30 Días',
    iconName: 'PlaneTakeoff',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Hasta 7 días hábiles',
    legalBase: 'TUPA Migraciones — Autorización de estadía fuera del país por trámite en curso',
    overview: 'Autorización gratuita para quien tiene un cambio de calidad o una prórroga en evaluación y necesita salir del Perú. Se otorga por 30 días calendario desde la fecha de salida que indiques y solo sirve para una salida.',
    pagaloFee: PAGALO_CODES.PERMISO_VIAJAR,
    importantWarnings: [
      'Solicítalo al menos 48 horas antes del viaje. La atención publicada es de hasta 7 días hábiles.',
      'El plazo máximo autorizado para estar fuera del país es de 30 DÍAS CALENDARIO improrrogables.',
      'Si sales del Perú SIN este permiso, tu trámite migratorio caerá en ABANDONO y será denegado automáticamente.',
      'Si permaneces en el exterior más de los 30 días autorizados, perderás el trámite en curso.'
    ],
    requirements: [
      {
        id: 'pv-1',
        title: 'Formulario de autorización y permisos',
        description: 'El permiso de viaje con trámite en curso es gratuito. No uses el código 00675: ese código corresponde a una multa.',
        mandatory: true
      },
      {
        id: 'pv-2',
        title: 'Número de Expediente en trámite activo',
        description: 'Tener una solicitud en curso ingresada en la Agencia Digital.',
        mandatory: true
      },
      {
        id: 'pv-3',
        title: 'Pasaje o boleto de viaje internacional de ida y vuelta',
        description: 'Con fechas claras que no superen los 30 días fuera de Perú.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Solicitud gratuita en la Agencia Digital',
        shortDesc: 'Sección Permisos: permiso especial de viaje.',
        fullInstruction: 'Entra a la Agencia Digital, abre Permisos y elige el permiso especial de viaje. Completa la fecha de salida. No hay tasa que pagar.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Inícialo con al menos 48 horas de anticipación. La atención puede tomar hasta 7 días hábiles.']
      },
      {
        stepNumber: 2,
        title: 'Solicitud en Agencia Digital',
        shortDesc: 'Módulo: Permisos Especiales -> Permiso para Salir del País.',
        fullInstruction: 'Ingresa tu número de expediente, valida el comprobante de pago y adjunta tu itinerario de vuelo.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Descarga e imprime la Autorización Electrónica de Viaje con código QR.']
      },
      {
        stepNumber: 3,
        title: 'Presentación en Control Fronterizo',
        shortDesc: 'Muestra la constancia al inspector de Migraciones al salir y entrar.',
        fullInstruction: 'Presenta el documento impreso tanto en la salida como en el retorno al Perú.',
        platform: 'Presencial',
        tips: ['Asegúrate de que sellen tu pasaporte con la fecha exacta de salida y reingreso.']
      }
    ],
    faqs: [
      {
        question: '¿Puedo solicitar prórroga de los 30 días desde el extranjero?',
        answer: 'No. Por expresa disposición legal, el plazo de 30 días es improrrogable bajo sanción de caducidad del expediente.'
      }
    ]
  },
  {
    id: 'certificado-movimiento-migratorio',
    slug: 'certificado-movimiento-migratorio-cmm',
    title: 'Certificado de Movimiento Migratorio (CMM)',
    shortTitle: 'Movimiento Migratorio',
    category: 'viajes',
    badge: '100% Digital Inmediato',
    iconName: 'History',
    targetAudience: 'Ambos',
    estimatedDuration: 'Emisión inmediata con firma digital',
    legalBase: 'D.L. N° 1350 y TUPA Migraciones',
    overview: 'Documento oficial emitido con firma y sello digital que certifica el récord histórico de todas las entradas y salidas internacionales del territorio peruano.',
    pagaloFee: PAGALO_CODES.MOVIMIENTO_MIGRATORIO,
    importantWarnings: [
      'Documento indispensable para trámites de Nacionalización, visas para otros países (EE.UU., España, etc.), trámites judiciales o de homologación de títulos.',
      'Cuenta con código de verificación digital para validar su autenticidad por terceros.'
    ],
    requirements: [
      {
        id: 'cmm-1',
        title: 'Pago por derecho de trámite (Código 07561 - S/ 15.10)',
        description: 'Voucher de Págalo.pe. Elige el concepto Certificado de movimiento migratorio, no otro servicio del mismo código.',
        mandatory: true
      },
      {
        id: 'cmm-2',
        title: 'Datos del documento de identidad',
        description: 'Ingresar a la Agencia Digital con los datos del titular.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago de la tasa en Págalo.pe (S/ 15.10)',
        shortDesc: 'Código 07561, concepto certificado de movimiento migratorio.',
        fullInstruction: 'Paga S/ 15.10 con el código 07561 y el documento del solicitante. El certificado tiene vigencia de 3 meses.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['El comprobante se valida automáticamente en segundos.']
      },
      {
        stepNumber: 2,
        title: 'Descarga inmediata en Agencia Digital',
        shortDesc: 'Módulo: Certificados -> Certificado de Movimiento Migratorio.',
        fullInstruction: 'Ingresa los datos del recibo y el sistema generará tu Certificado en PDF con firma digital oficial de Migraciones.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Guarda el archivo digital original; tiene plena validez jurídica sin necesidad de legalización notarial.']
      }
    ],
    faqs: [
      {
        question: '¿Qué vigencia tiene el Certificado de Movimiento Migratorio?',
        answer: 'La ficha oficial indica una vigencia de 3 meses. Algunas entidades piden además que tenga pocos días de emitido.'
      }
    ]
  },
  {
    id: 'tam-virtual',
    slug: 'tarjeta-andina-migracion-tam-virtual',
    title: 'Tarjeta Andina de Migración Virtual (TAM Virtual)',
    shortTitle: 'TAM Virtual',
    category: 'viajes',
    badge: 'Consulta Gratuita',
    iconName: 'FileBadge',
    targetAudience: 'Ambos',
    estimatedDuration: 'Descarga gratuita inmediata',
    legalBase: 'Decisión 397 de la Comunidad Andina y D.L. N° 1350',
    overview: 'Registro electrónico oficial que acredita el ingreso regular al territorio peruano y los días de permanencia autorizados otorgados por el inspector migratorio en el puesto de control.',
    importantWarnings: [
      'Ya no se entrega tarjeta física de papel en los aeropuertos internacionales; el registro es 100% digital.',
      'Puedes descargar tu TAM virtual en cualquier momento de forma gratuita ingresando tu número de documento.'
    ],
    requirements: [
      {
        id: 'tam-1',
        title: 'Número de Pasaporte o Documento de Ingreso',
        description: 'Mismo documento utilizado al pasar por el control migratorio.',
        mandatory: true
      },
      {
        id: 'tam-2',
        title: 'Fecha de ingreso al país y nacionalidad',
        description: 'Datos registrados en el sello de control.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Consulta oficial de TAM Virtual',
        shortDesc: 'Revisa las instrucciones y accede al servicio oficial en gob.pe.',
        fullInstruction: 'Ingresa desde la ficha oficial de gob.pe al sistema de Consulta TAM Virtual e introduce tus datos personales, nacionalidad y tipo de documento.',
        platform: 'Agencia Digital',
        directLink: OFFICIAL_PORTALS.TAM_VIRTUAL,
        tips: ['El servicio es completamente gratuito.']
      },
      {
        stepNumber: 2,
        title: 'Descarga de la constancia digital',
        shortDesc: 'Descarga tu documento con el código de barras y fecha límite.',
        fullInstruction: 'Verifica la fecha máxima de permanencia otorgada.',
        platform: 'Agencia Digital',
        tips: ['Ten siempre guardada una copia de tu TAM en tu celular.']
      }
    ],
    faqs: [
      {
        question: '¿Para qué trámites me piden la TAM Virtual?',
        answer: 'Es indispensable para hospedaje en hoteles con exoneración del IGV, para solicitar prórroga de turista, firmar contratos y para cualquier cambio de calidad migratoria inicial.'
      }
    ]
  },

  // ==========================================
  // 5. NACIONALIZACIÓN & CIUDADANÍA
  // ==========================================
  {
    id: 'nacionalizacion-matrimonio',
    slug: 'nacionalizacion-peruana-matrimonio',
    title: 'Nacionalización Peruana por Matrimonio',
    shortTitle: 'Nacionalidad por Matrimonio',
    category: 'nacionalizacion',
    badge: 'Ciudadanía Peruana',
    iconName: 'Award',
    targetAudience: 'Extranjeros',
    estimatedDuration: '6 a 12 meses (Evaluación y Título de Nacionalidad)',
    legalBase: 'Ley N° 26574 (Ley de Nacionalidad) y su Reglamento',
    overview: 'Permite a los extranjeros casados con ciudadanos peruanos obtener la nacionalidad peruana por matrimonio, conservando su nacionalidad de origen (si su país lo permite) y obteniendo el DNI peruano.',
    pagaloFee: PAGALO_CODES.NACIONALIZACION_MATRIMONIO,
    importantWarnings: [
      'Se requiere un mínimo de dos (2) años de matrimonio civil y de residencia continua en el Perú.',
      'No haber permanecido fuera del Perú por más de 183 días calendario consecutivos o acumulados en un año.',
      'Requiere rendir y aprobar el examen de evaluación sobre historia, geografía y cultura peruana, y declarar convivencia conyugal real.'
    ],
    requirements: [
      {
        id: 'nm-1',
        title: 'Pago por derecho de trámite (Código 07564 - S/ 204.40)',
        description: 'Pagado en Págalo.pe con el Carné de Extranjería.',
        mandatory: true
      },
      {
        id: 'nm-2',
        title: 'Acta de Matrimonio Civil RENIEC (Original)',
        description: 'Con antigüedad no mayor a 90 días, acreditando 2 años de casados.',
        mandatory: true
      },
      {
        id: 'nm-3',
        title: 'DNI del cónyuge peruano y Partida de Nacimiento del cónyuge',
        description: 'Documentos vigentes en original y copia.',
        mandatory: true
      },
      {
        id: 'nm-4',
        title: 'Ficha de Canje Internacional INTERPOL y Antecedentes Penales en Perú',
        description: 'Certificados de antecedentes policiales, penales y judiciales.',
        mandatory: true
      },
      {
        id: 'nm-5',
        title: 'Acreditación de Solvencia Económica Conyugal',
        description: 'Boletas de pago o declaraciones juradas SUNAT de cualquiera de los cónyuges.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Recopilación de documentos y antecedentes',
        shortDesc: 'INTERPOL, antecedentes penales, acta RENIEC y solvencia.',
        fullInstruction: 'Gestiona la Ficha INTERPOL y los certificados de antecedentes judiciales y penales.',
        platform: 'INTERPOL',
        tips: ['Los antecedentes tienen una vigencia máxima de 3 meses.']
      },
      {
        stepNumber: 2,
        title: 'Pago de la tasa oficial (S/ 204.40)',
        shortDesc: 'Código 07564, concepto nacionalización por matrimonio, S/ 204.40.',
        fullInstruction: 'Paga con el número de tu Carné de Extranjería.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Guarda el comprobante de pago.']
      },
      {
        stepNumber: 3,
        title: 'Ingreso del expediente y Evaluación Escrita',
        shortDesc: 'Presentación en Agencia Digital y citación para el examen.',
        fullInstruction: 'Ingresa la solicitud por Mesa de Partes. Serás citado para la entrevista conyugal y el examen de historia del Perú.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Repasa temas básicos de símbolos patrios, próceres y geografía nacional.']
      },
      {
        stepNumber: 4,
        title: 'Ceremonia de Juramentación y Título de Nacionalidad',
        shortDesc: 'Entrega del Título y trámite de DNI en RENIEC.',
        fullInstruction: 'Al emitirse la Resolución Suprema, participarás en la ceremonia de juramentación y entrega del Título de Nacionalidad Peruana.',
        platform: 'Presencial',
        tips: ['Con tu título de nacionalidad podrás acudir a RENIEC a tramitar tu DNI de peruano.']
      }
    ],
    faqs: [
      {
        question: '¿Debo renunciar a mi nacionalidad de origen?',
        answer: 'No para ciudadanos de España y países latinoamericanos con convenios de doble nacionalidad. Para otros países dependerá de las leyes de su país de origen.'
      }
    ]
  },
  {
    id: 'nacionalizacion-naturalizacion',
    slug: 'nacionalizacion-peruana-naturalizacion',
    title: 'Nacionalización Peruana por Naturalización',
    shortTitle: 'Nacionalidad por Naturalización',
    category: 'nacionalizacion',
    badge: '2 Años de Residencia',
    iconName: 'ShieldCheck',
    targetAudience: 'Extranjeros',
    estimatedDuration: '6 a 12 meses',
    legalBase: 'Ley N° 26574 y D.L. N° 1350',
    overview: 'Para personas extranjeras que cuentan con un mínimo de dos (2) años consecutivos de residencia legal en el Perú, con solvencia económica acreditada (mínimo 10 UIT de ingresos brutos anuales).',
    pagaloFee: PAGALO_CODES.NACIONALIZACION_NATURALIZACION,
    importantWarnings: [
      'Se exige acreditar ingresos anuales iguales o superiores a diez (10) Unidades Impositivas Tributarias (UIT).',
      'El empleador o entidad contratante debe tener RUC en estado Activo y Habido en SUNAT.',
      'Aprobar el examen de evaluación sobre historia y cultura peruana.'
    ],
    requirements: [
      {
        id: 'nn-1',
        title: 'Pago por derecho de trámite (Código 07564 - S/ 301.50)',
        description: 'Voucher de Págalo.pe con el número de Carné de Extranjería.',
        mandatory: true
      },
      {
        id: 'nn-2',
        title: 'Acreditación de Ingresos mínimos de 10 UIT anuales',
        description: 'Dependiente: Boletas de pago y certificado de 5ta categoría. Independiente: Declaración Anual de Renta de 4ta categoría y RHEs.',
        mandatory: true
      },
      {
        id: 'nn-3',
        title: 'Ficha INTERPOL y Récord de Movimiento Migratorio',
        description: 'Certificado de no tener antecedentes y CMM acreditando permanencia continua.',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Validación de Solvencia Tributaria (SUNAT)',
        shortDesc: 'Verifica que tus ingresos anuales superen las 10 UIT.',
        fullInstruction: 'Descarga tu Declaración Jurada Anual de Impuesto a la Renta y Reporte Tributario de SUNAT.',
        platform: 'SUNAT',
        tips: ['Usa nuestro evaluador de RUC y solvencia para verificar tu perfil.']
      },
      {
        stepNumber: 2,
        title: 'Pago de la tasa oficial (S/ 301.50)',
        shortDesc: 'Código 07564, concepto naturalización, S/ 301.50.',
        fullInstruction: 'Paga con el número de tu carné.',
        platform: 'Págalo.pe',
        directLink: OFFICIAL_PORTALS.PAGALO_PE,
        tips: ['Conserva el comprobante digital.']
      },
      {
        stepNumber: 3,
        title: 'Evaluación y Juramentación',
        shortDesc: 'Examen de conocimientos y Título de Nacionalidad.',
        fullInstruction: 'Rinde la evaluación escrita y recibe tu título de nacionalidad peruana.',
        platform: 'Presencial',
        tips: ['¡Felicitaciones! Podrás tramitar tu DNI y Pasaporte Peruano.']
      }
    ],
    faqs: [
      {
        question: '¿Cuánto es el ingreso mínimo de 10 UIT anuales?',
        answer: 'Con la UIT 2026 (S/ 5,500), 10 UIT equivalen a S/ 55,000 brutos anuales (aprox. S/ 4,580 mensuales sustentados).'
      }
    ]
  }
];
