import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Evento } from '../../../core/models/evento';
import { Inscrito } from '../../../core/models/inscrito';
import { Participante } from '../../../core/models/participante';
import { EventoService } from '../../../core/services/evento.service';
import { InscripcionService } from '../../../core/services/inscripcion.service';
import { ParticipanteService } from '../../../core/services/participante.service';
import { Alerta } from '../../../shared/alerta/alerta';
import { Cargando } from '../../../shared/cargando/cargando';

@Component({
  selector: 'app-detalle-evento',
  imports: [DatePipe, RouterLink, Alerta, Cargando],
  templateUrl: './detalle-evento.html'
})
export class DetalleEvento implements OnInit {
  private route = inject(ActivatedRoute);
  private eventoService = inject(EventoService);
  private participanteService = inject(ParticipanteService);
  private inscripcionService = inject(InscripcionService);

  id = 0;
  evento = signal<Evento | null>(null);
  inscritos = signal<Inscrito[]>([]);
  participantes = signal<Participante[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');

  // participantes que todavía no están inscritos
  disponibles = computed(() => {
    const ids = this.inscritos().map(i => i.participanteId);
    return this.participantes().filter(p => !ids.includes(p.id));
  });

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));


    forkJoin({
      evento: this.eventoService.obtener(this.id),
      inscritos: this.inscripcionService.listar(this.id),
      participantes: this.participanteService.listar()
    }).subscribe({
      next: datos => {
        this.evento.set(datos.evento);
        this.inscritos.set(datos.inscritos);
        this.participantes.set(datos.participantes);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el evento.');
        this.cargando.set(false);
      }
    });
  }

  inscribir(participanteId: number) {
    this.mensaje.set('');
    this.error.set('');

    if (!participanteId) {
      this.error.set('Selecciona un participante.');
      return;
    }

    this.inscripcionService.inscribir(this.id, participanteId).subscribe({
      next: () => {
        this.mensaje.set('Participante inscrito.');
        this.cargarInscritos();
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.mensaje ?? 'No se pudo inscribir al participante.');
      }
    });
  }

  private cargarInscritos() {
    this.inscripcionService.listar(this.id).subscribe(inscritos => this.inscritos.set(inscritos));
  }
}