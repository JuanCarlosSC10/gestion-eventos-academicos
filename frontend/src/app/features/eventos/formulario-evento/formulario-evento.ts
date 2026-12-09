import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { TIPOS_EVENTO } from '../../../core/models/evento';
import { EventoService } from '../../../core/services/evento.service';
import { Alerta } from '../../../shared/alerta/alerta';
import { Cargando } from '../../../shared/cargando/cargando';

@Component({
  selector: 'app-formulario-evento',
  imports: [ReactiveFormsModule, RouterLink, Alerta, Cargando],
  templateUrl: './formulario-evento.html'
})
export class FormularioEvento implements OnInit {
  private fb = inject(FormBuilder);
  private eventoService = inject(EventoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  tipos = TIPOS_EVENTO;
  id = 0; // 0 significa evento nuevo
  cargando = signal(false);
  guardando = signal(false);
  error = signal('');

  // el pattern evita que solo escriban espacios
  formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    tipo: ['', Validators.required],
    fecha: ['', Validators.required],
    lugar: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    descripcion: ['', Validators.maxLength(500)]
  });

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) this.cargarEvento();
  }

  cargarEvento() {
    this.cargando.set(true);

    this.eventoService.obtener(this.id).subscribe({
      next: evento => {
        this.formulario.patchValue({ ...evento, fecha: evento.fecha.slice(0, 16) });
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el evento.');
        this.cargando.set(false);
      }
    });
  }

  esInvalido(campo: 'nombre' | 'tipo' | 'fecha' | 'lugar' | 'descripcion') {
    const control = this.formulario.controls[campo];
    return control.invalid && control.touched;
  }

  guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set('');
    const datos = this.formulario.getRawValue();

    const peticion: Observable<unknown> = this.id
      ? this.eventoService.actualizar(this.id, datos)
      : this.eventoService.crear(datos);

    peticion.subscribe({
      next: () => {
        const mensaje = this.id ? 'Evento actualizado.' : 'Evento registrado.';
        this.router.navigate(['/eventos'], { state: { mensaje } });
      },
      error: () => {
        this.error.set('No se pudo guardar el evento.');
        this.guardando.set(false);
      }
    });
  }
}