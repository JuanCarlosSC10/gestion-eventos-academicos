import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evento } from '../../../core/models/evento';

@Component({
  selector: 'app-tarjeta-evento',
  imports: [DatePipe, RouterLink],
  templateUrl: './tarjeta-evento.html'
})
export class TarjetaEvento {
  evento = input.required<Evento>();
  eliminar = output<Evento>();

  // un color para cada tipo
  colores: Record<string, string> = {
    'Académico': 'bg-primary',
    'Conferencia': 'bg-success',
    'Taller': 'bg-warning text-dark',
    'Seminario': 'bg-info text-dark'
  };
}