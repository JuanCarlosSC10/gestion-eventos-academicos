import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Evento, EventoForm } from '../models/evento';

@Injectable({ providedIn: 'root' })
export class EventoService {
  private http = inject(HttpClient);
  private url = '/api/eventos';

  listar(buscar = '') {
    return this.http.get<Evento[]>(this.url, { params: { buscar } });
  }

  obtener(id: number) {
    return this.http.get<Evento>(`${this.url}/${id}`);
  }

  crear(evento: EventoForm) {
    return this.http.post<Evento>(this.url, evento);
  }

  actualizar(id: number, evento: EventoForm) {
    return this.http.put<void>(`${this.url}/${id}`, evento);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}