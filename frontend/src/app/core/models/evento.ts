export interface Evento {
  id: number;
  nombre: string;
  tipo: string;
  fecha: string;
  lugar: string;
  descripcion?: string;
  totalInscritos: number;
}

// datos para crear o editar
export type EventoForm = Omit<Evento, 'id' | 'totalInscritos'>;

export const TIPOS_EVENTO = ['Académico', 'Conferencia', 'Taller', 'Seminario'];