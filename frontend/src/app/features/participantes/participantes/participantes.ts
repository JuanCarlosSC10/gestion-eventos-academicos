import { Component, OnInit, inject, signal } from '@angular/core';
import { Participante } from '../../../core/models/participante';
import { ParticipanteService } from '../../../core/services/participante.service';
import { Alerta } from '../../../shared/alerta/alerta';
import { Cargando } from '../../../shared/cargando/cargando';
import { FormularioParticipante } from '../formulario-participante/formulario-participante';

@Component({
  selector: 'app-participantes',
  imports: [Alerta, Cargando, FormularioParticipante],
  templateUrl: './participantes.html'
})
export class Participantes implements OnInit {
  private participanteService = inject(ParticipanteService);

  participantes = signal<Participante[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.participanteService.listar().subscribe({
      next: participantes => {
        this.participantes.set(participantes);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los participantes. Revisa que la API esté encendida.');
        this.cargando.set(false);
      }
    });
  }

  alRegistrar() {
    this.mensaje.set('Participante registrado.');
    this.cargar();
  }
}