export type TipoUsuario = "estudiante" | "docente";

export type TipoReporte = "confidencial" | "anonimo";

export type EstadoReporte =
  | "recibido"
  | "en_revision"
  | "en_seguimiento"
  | "resuelto"
  | "cerrado";

export interface Reporte {
  id?: string;

  folio?: string;

  tipoUsuario: TipoUsuario;

  tipoReporte: TipoReporte;

  nombre?: string;

  numeroCuenta?: string;

  semestre?: string;

  correo: string;

  telefono?: string;

  asunto: string;

  descripcion: string;

  lugarIncidente?: string;

  fechaIncidente?: string;

  involucrados?: string;

  evidencias?: string[];

  enlaceDrive?: string;

  estado?: EstadoReporte;

  createdAt?: string;

  prioridad?: "alta" | "media" | "baja";

observaciones?: string;

accionesRealizadas?: string;

resolucion?: string;

ultimaActualizacion?: string;

fechaRecepcion?: string;

fechaCierre?: string;
}