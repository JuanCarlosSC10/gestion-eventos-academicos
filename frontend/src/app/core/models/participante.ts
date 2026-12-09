export interface Participante {
  id: number;
  nombre: string;
  correo: string;
  tipo: string;
}

// datos para registrar
export type ParticipanteForm = Omit<Participante, 'id'>;

export const TIPOS_PARTICIPANTE = ['Estudiante', 'Docente'];