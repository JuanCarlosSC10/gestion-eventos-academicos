import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Subject, Subscription, debounceTime, distinctUntilChanged, map } from 'rxjs';
import { Evento, TIPOS_EVENTO } from '../../../core/models/evento';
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
  private destroyRef = inject(DestroyRef);

  readonly tipos = TIPOS_EVENTO;

  eventos = signal<Evento[]>([]);
  tipoSeleccionado = signal<string>('Todos');
  cargando = signal(true);
  error = signal('');
  mensaje = signal<string>(history.state?.mensaje ?? '');
  eventoAEliminar = signal<Evento | null>(null);
  busqueda = signal('');


  eventosFiltrados = computed(() => {
    const tipo = this.tipoSeleccionado();
    if (tipo === 'Todos') return this.eventos();
    return this.eventos().filter(e => e.tipo === tipo);
  });

  private escritura = new Subject<string>();
  private peticion?: Subscription;

  ngOnInit() {
    this.escritura
      .pipe(
        map(texto => (texto.trim().length < 2 ? '' : texto.trim())),
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(texto => {
        this.busqueda.set(texto);
        this.cargarEventos();
      });

    this.cargarEventos();
  }

  escribir(texto: string) {
    this.escritura.next(texto);
  }

  seleccionarTipo(tipo: string) {
    this.tipoSeleccionado.set(tipo);
  }

  cargarEventos() {
    this.peticion?.unsubscribe();
    this.error.set('');

    this.peticion = this.eventoService.listar(this.busqueda()).subscribe({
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