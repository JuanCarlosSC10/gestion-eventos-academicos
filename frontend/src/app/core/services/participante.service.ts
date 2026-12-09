import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Participante, ParticipanteForm } from '../models/participante';

@Injectable({ providedIn: 'root' })
export class ParticipanteService {
  private http = inject(HttpClient);
  private url = '/api/participantes';

  listar() {
    return this.http.get<Participante[]>(this.url);
  }

  crear(participante: ParticipanteForm) {
    return this.http.post<Participante>(this.url, participante);
  }
}