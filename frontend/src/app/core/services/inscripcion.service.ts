import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Inscrito } from '../models/inscrito';

@Injectable({ providedIn: 'root' })
export class InscripcionService {
  private http = inject(HttpClient);

  listar(eventoId: number) {
    return this.http.get<Inscrito[]>(`/api/eventos/${eventoId}/inscripciones`);
  }

  inscribir(eventoId: number, participanteId: number) {
    return this.http.post(`/api/eventos/${eventoId}/inscripciones`, { participanteId });
  }
}