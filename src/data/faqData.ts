export interface FAQItem {
  id: string;
  category: 'multas' | 'pasaporte' | 'carnet' | 'agencia' | 'viajes';
  question: string;
  answer: string;
}

export const FAQ_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'multas',
    question: '¿Cómo se calcula la multa por exceso de permanencia en Perú?',
    answer: 'La multa por exceso de permanencia se calcula aplicando el 0.1% de la Unidad Impositiva Tributaria (UIT) por cada día calendario de permanencia irregular desde el día siguiente al vencimiento del plazo otorgado.'
  },
  {
    id: 'faq-2',
    category: 'multas',
    question: '¿Puedo solicitar fraccionamiento de multas si aún no tengo resolución?',
    answer: 'Sí. En la Agencia Digital puedes pedir el fraccionamiento de la multa. La cuota inicial mínima es el 5% de la deuda y cada cuota mensual no puede ser menor al 2% de la UIT. El plazo máximo es 36 meses y estas multas no generan intereses. No hay una tasa aparte con código 00677: ese código corresponde a una multa.'
  },
  {
    id: 'faq-3',
    category: 'pasaporte',
    question: '¿Qué hacer si no encuentro citas disponibles para pasaporte?',
    answer: 'Migraciones abre cupos adicionales todos los días a las 8:00 AM y 2:00 PM. Además, si tienes un vuelo programado dentro de las 48 horas siguientes, puedes obtener atención directa e inmediata sin cita en la sede de Breña o Aeropuerto Jorge Chávez presentando tus boletos aéreos confirmados.'
  },
  {
    id: 'faq-4',
    category: 'carnet',
    question: '¿Cuál es la diferencia entre el CPP y el Carné de Extranjería?',
    answer: 'El Carné de Permiso Temporal de Permanencia (CPP) es un documento temporal de regularización que otorga estatus migratorio temporal. El Carné de Extranjería acredita una Calidad Migratoria Residente (por trabajo, familiar, estudiante, etc.) y permite acceder a mayores derechos bancarios, laborales y permanencia renovable anualmente.'
  },
  {
    id: 'faq-5',
    category: 'viajes',
    question: '¿Puedo salir del Perú si mi trámite de residencia está en proceso?',
    answer: 'Si tienes un cambio de calidad o una prórroga en evaluación y necesitas salir, solicita antes el permiso especial de viaje en la Agencia Digital. Es gratuito, debes pedirlo con al menos 48 horas de anticipación y autoriza una salida de hasta 30 días. No pagues el código 00675: corresponde a la multa por exceso de permanencia.'
  }
];
