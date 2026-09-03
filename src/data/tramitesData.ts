import { Tramite } from '../types/tramites';
import { PAGALO_CODES } from './legalData';

export const TRAMITES_LIST: Tramite[] = [
  {
    id: 'pasaporte-menores',
    slug: 'pasaporte-electronico-menores',
    title: 'Pasaporte Electrónico para Menores de Edad',
    shortTitle: 'Pasaporte Menores',
    category: 'pasaporte',
    badge: 'Trámite Presencial con Cita',
    iconName: 'Baby',
    targetAudience: 'Peruanos',
    estimatedDuration: 'Mismo día de la cita (aprox. 1 a 2 horas)',
    legalBase: 'D.L. N° 1350 y TUPA Superintendencia Nacional de Migraciones',
    overview: 'Guía oficial para la expedición de pasaporte ordinario electrónico a niños y adolescentes menores de 18 años de nacionalidad peruana. Es obligatoria la presencia física del menor y al menos uno de los progenitores.',
    pagaloFee: PAGALO_CODES.PASAPORTE_ELECTRONICO,
    importantWarnings: [
      'Si solo asiste uno de los padres y el menor viajará al extranjero, recuerda que la emisión del pasaporte NO reemplaza la Autorización de Viaje Notarial.',
      'El DNI del menor y de los padres debe estar vigente y sin multas electorales pendientes.',
      'Si el padre o madre es extranjero, debe presentar su Pasaporte o Carné de Extranjería vigente.',
      'No se requiere llevar fotos impresas; la fotografía se toma digitalmente en la sede de Migraciones.'
    ],
    requirements: [
      {
        id: 'pm-1',
        title: 'Presencia física del menor de edad',
        description: 'El niño, niña o adolescente debe acudir obligatoriamente a la cita para la captura biométrica (foto, huellas y firma si aplica).',
        mandatory: true
      },
      {
        id: 'pm-2',
        title: 'DNI físico del menor de edad (Vigente)',
        description: 'DNI original, en buen estado y con datos actualizados (domicilio y estado).',
        mandatory: true
      },
      {
        id: 'pm-3',
        title: 'DNI del padre o madre acompañante (Vigente)',
        description: 'DNI original del progenitor peruano. No tener multas electorales activas en el JNE.',
        mandatory: true
      },
      {
        id: 'pm-4',
        title: 'Constancia de Pago en Págalo.pe (Código 01810)',
        description: 'Pago de S/ 120.90 con el número de DNI del menor de edad.',
        mandatory: true
      },
      {
        id: 'pm-5',
        title: 'Constancia de Cita Electrónica Impresa o Digital',
        description: 'Ticket generado en el portal de citas de Migraciones con fecha, hora y sede asignada.',
        mandatory: true
      },
      {
        id: 'pm-6',
        title: 'Poder Notarial / Consular (Solo si acude un apoderado)',
        description: 'Si ninguno de los padres puede acudir, se requiere Poder Especial Notarial o Consular otorgado por ambos padres con facultad expresa para tramitar el pasaporte.',
        mandatory: false,
        notes: 'Debe tener una antigüedad no mayor a 30 días si fue emitido en Perú, o 90 días legalizado por Cancillería si fue emitido en el exterior.'
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pago del derecho de trámite (S/ 120.90)',
        shortDesc: 'Paga con el DNI del menor en Págalo.pe o Banco de la Nación.',
        fullInstruction: 'Ingresa a Págalo.pe o acude a una agencia del Banco de la Nación. Busca el código 01810 "Pasaporte Electrónico Ordinario". IMPORTANTE: Digita el número de DNI del MENOR de edad, NO el del padre.',
        platform: 'Págalo.pe',
        directLink: 'https://pagalo.pe',
        tips: [
          'Guarda el voucher digital (PDF) o comprobante físico.',
          'El pago tiene vigencia y no vence al día siguiente, puedes usarlo para sacar cita cuando haya disponibilidad.'
        ]
      },
      {
        stepNumber: 2,
        title: 'Reserva de Cita en Línea',
        shortDesc: 'Selecciona sede, fecha y horario.',
        fullInstruction: 'Ingresa al Sistema de Citas en Línea de Migraciones. Ingresa los datos del menor, el código de verificación del voucher y selecciona la sede más cercana.',
        platform: 'Agencia Digital',
        directLink: 'https://citasenlinea.migraciones.gob.pe/',
        tips: [
          'Las citas se habilitan periódicamente a las 8:00 AM y 2:00 PM.',
          'Si tienes un vuelo de urgencia dentro de las próximas 48 horas, puedes acudir a la sede del Aeropuerto Jorge Chávez o Breña sin cita con tus boletos aéreos pagados.'
        ]
      },
      {
        stepNumber: 3,
        title: 'Asistencia a la Sede y Toma Biométrica',
        shortDesc: 'Llega 15 minutos antes con el menor y los documentos originales.',
        fullInstruction: 'Acude a la sede asignada con el menor. Presenten sus documentos originales. En el módulo se tomarán las huellas, firma y fotografía del menor.',
        platform: 'Presencial',
        tips: [
          'Evitar prendas de color blanco para la fotografía.',
          'No llevar lentes de contacto de color ni accesorios brillantes en la cabeza.'
        ]
      },
      {
        stepNumber: 4,
        title: 'Entrega del Pasaporte',
        shortDesc: 'Recepción del pasaporte electrónico.',
        fullInstruction: 'Tras la toma de datos, el pasaporte se imprime en la misma sede y se entrega el mismo día previa verificación de datos impresos.',
        platform: 'Presencial',
        tips: [
          'Revisa bien que los nombres, apellidos y fecha de nacimiento estén exactamente iguales a la partida de nacimiento / DNI antes de retirarte.'
        ]
      }
    ],
    faqs: [
      {
        question: '¿Qué vigencia tiene el pasaporte para menores de edad?',
        answer: 'Para menores de 0 a 11 años: 3 años de vigencia. Para adolescentes de 12 a 17 años: 5 años de vigencia. A partir de los 18 años, el nuevo pasaporte tiene 10 años de vigencia.'
      },
      {
        question: '¿Puedo sacar pasaporte de emergencia para mi hijo?',
        answer: 'Sí. Si tienes boleto aéreo comprado con salida en las próximas 48 horas hábiles, puedes tramitar el pasaporte de emergencia en la sede del Aeropuerto Internacional Jorge Chávez o Jefatura de Breña sin necesidad de cita previa.'
      }
    ]
  },
  {
    id: 'prorroga-residencia',
    slug: 'prorroga-de-residencia',
    title: 'Prórroga de Residencia (Extranjeros)',
    shortTitle: 'Prórroga Residencia',
    category: 'residencia',
    badge: '100% Online en Agencia Digital',
    iconName: 'Clock',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Aprobación automática o evaluación de hasta 30 días hábiles',
    legalBase: 'Artículo 63 del Reglamento del D.L. N° 1350 de Migraciones',
    overview: 'Trámite obligatorio anual para personas extranjeras con Calidad Migratoria Residente (Trabajador, Familiar de Residente, Religioso, Estudiante, etc.) que desean extender la vigencia de su calidad migratoria por un año adicional.',
    pagaloFee: PAGALO_CODES.PRORROGA_RESIDENCIA,
    importantWarnings: [
      'Debes solicitar la prórroga dentro de los 30 DÍAS CALENDARIO ANTES del vencimiento de tu residencia.',
      'Si realizas el trámite después del vencimiento, se generará una multa diaria por no solicitar prórroga de residencia a tiempo.',
      'No debes tener antecedentes policiales, judiciales ni penales vigentes en Perú.'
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
        title: 'Constancia de Pago en Págalo.pe (Código 00756)',
        description: 'Pago de S/ 25.60 con el número de Carné de Extranjería del titular.',
        mandatory: true
      },
      {
        id: 'pr-3',
        title: 'Sustento según Calidad Migratoria',
        description: 'Trabajador: Recibos por honorarios/declaraciones juradas o boletas de pago recientes. Familiar de Residente: Partida de matrimonio/nacimiento y DNI/Carné del familiar.',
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
        title: 'Pago del derecho de trámite (S/ 25.60)',
        shortDesc: 'Paga con el código 00756 en Págalo.pe.',
        fullInstruction: 'Accede a Págalo.pe, busca el código 00756 "Prórroga de Residencia" y efectúa el pago ingresando el número de tu Carné de Extranjería.',
        platform: 'Págalo.pe',
        directLink: 'https://pagalo.pe',
        tips: [
          'Verifica que el número de carné coincida exactamente.'
        ]
      },
      {
        stepNumber: 2,
        title: 'Ingreso a la Agencia Digital de Migraciones',
        shortDesc: 'Selecciona "Extranjero" e inicia sesión con tus datos.',
        fullInstruction: 'Ingresa al portal de la Agencia Digital. Escoge tipo de documento (Carné de Extranjería), digita tus datos personales y código de seguridad.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: [
          'Usa un navegador en modo normal (Chrome/Firefox/Edge).'
        ]
      },
      {
        stepNumber: 3,
        title: 'Selección del trámite y Carga de Requisitos',
        shortDesc: 'Ruta: Prórroga de Residencia -> Ingresar Datos del Recibo.',
        fullInstruction: 'Ve al menú lateral izquierdo, haz clic en "PRÓRROGA DE RESIDENCIA", selecciona tu calidad migratoria, valida el código del recibo de pago y adjunta los documentos de sustento en formato PDF (máximo 5MB por archivo).',
        platform: 'Agencia Digital',
        tips: [
          'Todos los archivos deben ser PDF legibles sin contraseña.',
          'Si eres trabajador independiente, adjunta tus últimos 3 recibos por honorarios y pagos a cuenta de Renta (Formulario virtual SUNAT).'
        ]
      },
      {
        stepNumber: 4,
        title: 'Descarga de Constancia de Trámite',
        shortDesc: 'Descarga tu documento de trámite en curso.',
        fullInstruction: 'Al finalizar el envío exitoso, el sistema generará tu documento de Formulario F-007 y la Constancia de Trámite con número de expediente y código de verificación.',
        platform: 'Agencia Digital',
        tips: [
          'Guarda el PDF de la constancia. Este documento acredita tu regularidad mientras Migraciones emite la resolución.'
        ]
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
    id: 'cambio-calidad-migratoria',
    slug: 'cambio-de-calidad-migratoria',
    title: 'Cambio de Calidad Migratoria (Residencia / Especial)',
    shortTitle: 'Cambio de Calidad',
    category: 'calidad',
    badge: 'Trámite Digital con Evaluación',
    iconName: 'FileCheck',
    targetAudience: 'Extranjeros',
    estimatedDuration: 'Hasta 30 días hábiles',
    legalBase: 'Artículos 53 al 62 del Reglamento del D.L. N° 1350',
    overview: 'Permite a los extranjeros que se encuentran en el Perú con calidad migratoria temporal (turista, CPP, negocios, etc.) o que desean cambiar de categoría (ej. de estudiante a trabajador, o a familiar de residente/peruano) obtener la residencia formal en el país.',
    pagaloFee: PAGALO_CODES.CAMBIO_CALIDAD,
    importantWarnings: [
      'Debes encontrarte en situación migratoria regular o haber solicitado el fraccionamiento de multas acumuladas.',
      'Si aplicas por vínculo familiar, las partidas o actas extranjeras deben contar con Apostilla de La Haya o legalización consular y traducción jurada en Perú.'
    ],
    requirements: [
      {
        id: 'cc-1',
        title: 'Pago por derecho de trámite (Código 00757 - S/ 161.40)',
        description: 'Voucher de Págalo.pe con el número de documento de identidad del solicitante.',
        mandatory: true
      },
      {
        id: 'cc-2',
        title: 'Ficha de Canje Internacional INTERPOL',
        description: 'Ficha vigente emitida por la Policía Nacional del Perú / INTERPOL (para mayores de 18 años).',
        mandatory: true,
        notes: 'Excepto menores de edad y calidad migratoria familiar de peruano en ciertos casos previstos por ley.'
      },
      {
        id: 'cc-3',
        title: 'Sustento de Solvencia Económica o Vínculo',
        description: 'Contrato de trabajo aprobado por el MINTRA / comprobantes RUC, o Partida de matrimonio / nacimiento inscrita en RENIEC.',
        mandatory: true
      },
      {
        id: 'cc-4',
        title: 'Documento de Identidad Original y Copia',
        description: 'Pasaporte o Carné de Permiso Temporal de Permanencia (CPP).',
        mandatory: true
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Obtención de Ficha de INTERPOL',
        shortDesc: 'Reserva cita en la web de INTERPOL Perú y acude a la toma de huellas.',
        fullInstruction: 'Paga la tasa policial (Código 08141 en Banco de la Nación), agenda tu cita en el portal de INTERPOL Perú y acude a la sede de Monterrico o descentralizada para obtener tu Ficha de Canje.',
        platform: 'Presencial',
        tips: ['Gestiona esta cita con 2 a 3 semanas de anticipación.']
      },
      {
        stepNumber: 2,
        title: 'Pago del derecho de trámite (S/ 161.40)',
        shortDesc: 'Código 00757 en Págalo.pe.',
        fullInstruction: 'Paga en Págalo.pe indicando el código 00757 con tu número de documento.',
        platform: 'Págalo.pe',
        directLink: 'https://pagalo.pe',
        tips: ['Verifica el monto exacto antes de confirmar la transacción.']
      },
      {
        stepNumber: 3,
        title: 'Presentación del expediente en Agencia Digital',
        shortDesc: 'Módulo: Cambio de Calidad Migratoria.',
        fullInstruction: 'Ingresa a la Agencia Digital de Migraciones, selecciona "CAMBIO DE CALIDAD MIGRATORIA", escoge la categoría (Trabajador, Familiar, Especial Residente, etc.), llena el formulario F-004 y sube los documentos escaneados en formato PDF.',
        platform: 'Agencia Digital',
        directLink: 'https://agenciavirtual.migraciones.gob.pe/agencia-virtual/inicio',
        tips: ['Revisa que tu correo electrónico esté correctamente escrito; allí recibirás las notificaciones de Migraciones.']
      },
      {
        stepNumber: 4,
        title: 'Seguimiento y Registro Biométrico',
        shortDesc: 'Atiende observaciones y asiste al registro fotográfico.',
        fullInstruction: 'Monitorea el Buzón Electrónico de Migraciones. Si tu solicitud es admitida, se generará una cita de captura biométrica para la emisión de tu Carné de Extranjería.',
        platform: 'Agencia Digital',
        tips: ['Tienes un plazo de 10 días hábiles para subsanar cualquier documento observado.']
      }
    ],
    faqs: [
      {
        question: '¿Puedo trabajar mientras mi trámite está en evaluación?',
        answer: 'Puedes solicitar un "Permiso de Trabajo Extraordinario en Trámite" a través de la misma Agencia Digital para estar habilitado legalmente durante la espera de tu resolución.'
      }
    ]
  },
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
      'Debes llegar con 15 a 20 minutos de anticipación.',
      'Presentar la constancia de cita impresa y documento de identidad original.',
      'No usar maquillaje excesivo, peinados que cubran la frente/orejas, ni accesorios metálicos que interfieran con la cámara.'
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
        description: 'Pasaporte original, Carné de Permiso Temporal o cédula según corresponda.',
        mandatory: true
      },
      {
        id: 'rb-3',
        title: 'Comprobante de Pago de emisión de carné (Código 00758 - S/ 49.90)',
        description: 'En caso de que el trámite no haya incluido la tasa de emisión del plástico.',
        mandatory: false
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Generación de Cita Biometría',
        shortDesc: 'Ingresa con tu número de expediente a la Agencia Digital.',
        fullInstruction: 'Accede a la Agencia Digital -> Citas en Línea -> Registro Biométrico. Ingresa tu número de expediente y selecciona la sede y fecha disponible.',
        platform: 'Agencia Digital',
        directLink: 'https://citasenlinea.migraciones.gob.pe/',
        tips: ['Guarda el PDF con el código de barras y QR.']
      },
      {
        stepNumber: 2,
        title: 'Presentación en la Jefatura Zonal / Sede',
        shortDesc: 'Pasa por el módulo de triaje y verificación de identidad.',
        fullInstruction: 'Entrega tu cita impresa en la puerta de ingreso de la sede seleccionada. Serás llamado al módulo de captura biométrica.',
        platform: 'Presencial',
        tips: ['Lleva lapicero de tinta negra por si se requiere firma en libro físico.']
      },
      {
        stepNumber: 3,
        title: 'Captura de Huellas, Fotografía y Firma',
        shortDesc: 'Registro en el sistema nacional de extranjería.',
        fullInstruction: 'El operador capturará tus 10 huellas dactilares y tu fotografía frontal. Validarás en pantalla que tus nombres, apellidos y nacionalidad estén correctos.',
        platform: 'Presencial',
        tips: ['Revisa la pantalla del operador antes de dar la conformidad.']
      },
      {
        stepNumber: 4,
        title: 'Recojo del Carné de Extranjería / CPP',
        shortDesc: 'En promedio 5 a 15 días hábiles después del biométrico.',
        fullInstruction: 'Consulta el estado de entrega en la web de Migraciones. Cuando figure "LISTO PARA RECOJO", agenda cita o acude en el horario de entregas con tu constancia.',
        platform: 'Agencia Digital',
        tips: ['El titular debe acudir personalmente a recoger el documento físico.']
      }
    ],
    faqs: [
      {
        question: '¿Puedo cambiar la fecha de mi cita biométrica?',
        answer: 'Sí, puedes reprogramar tu cita a través de la Agencia Digital hasta 48 horas antes de la fecha original seleccionada.'
      }
    ]
  }
];
