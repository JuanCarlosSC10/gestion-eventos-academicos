import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evento } from '../../../core/models/evento';
import { EventoService } from '../../../core/services/evento.service';
import { Alerta } from '../../../shared/alerta/alerta';
import { Cargando } from '../../../shared/cargando/cargando';
import { ModalConfirmacion } from '../../../shared/modal-confirmacion/modal-confirmacion';
import { TarjetaEvento } from '../tarjeta-evento/tarjeta-evento';

@Component({
  selector: 'app-lista-eventos',
  imports: [RouterLink, Alerta, Cargando, ModalConfirmacion, TarjetaEvento],
  templateUrl: './lista-eventos.html'
})
export class ListaEventos implements OnInit {
  private eventoService = inject(EventoService);

  eventos = signal<Evento[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal<string>(history.state?.mensaje ?? '');
  eventoAEliminar = signal<Evento | null>(null);

  ngOnInit() {
    this.cargarEventos();
  }

  cargarEventos(buscar = '') {
    this.cargando.set(true);
    this.error.set('');

    this.eventoService.listar(buscar).subscribe({
      next: eventos => {
        this.eventos.set(eventos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los eventos. Revisa que la API esté encendida.');
        this.cargando.set(false);
      }
    });
  }

  eliminar() {
    const evento = this.eventoAEliminar();
    if (!evento) return;

    this.eventoAEliminar.set(null);
    this.eventoService.eliminar(evento.id).subscribe({
      next: () => {
        this.mensaje.set('Evento eliminado.');
        this.cargarEventos();
      },
      error: () => this.error.set('No se pudo eliminar el evento.')
    });
  }
}