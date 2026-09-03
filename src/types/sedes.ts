export interface SedeMigraciones {
  id: string;
  nombre: string;
  departamento: string;
  provincia: string;
  distrito: string;
  tipo: 'Jefatura Zonal' | 'Puesto de Control Fronterizo' | 'Centro MAC' | 'Oficina Descentralizada';
  direccion: string;
  horario: string;
  telefono: string;
  servicios: string[];
  lat: number;
  lng: number;
  googleMapsUrl: string;
  wazeUrl: string;
}

export interface ExpedienteUsuario {
  id: string;
  numeroExpediente?: string;
  codigoVerificacion?: string;
  tramiteId: string;
  tramiteTitulo: string;
  fechaCreacion: string;
  fechaCita?: string;
  fechaVencimientoResidencia?: string;
  estado: 'en_preparacion' | 'ingresado_digital' | 'cita_pendiente' | 'observado' | 'aprobado' | 'finalizado';
  notas: string;
  recordatorioActivo: boolean;
  comprobantePagoNumero?: string;
  montoPagado?: number;
}

export interface AppNotification {
  id: string;
  titulo: string;
  mensaje: string;
  fecha: string;
  tipo: 'alerta' | 'recordatorio' | 'informativo';
  leido: boolean;
  actionUrl?: string;
}
