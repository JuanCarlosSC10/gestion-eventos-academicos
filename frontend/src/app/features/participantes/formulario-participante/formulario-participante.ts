import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TIPOS_PARTICIPANTE } from '../../../core/models/participante';
import { ParticipanteService } from '../../../core/services/participante.service';
import { Alerta } from '../../../shared/alerta/alerta';

@Component({
  selector: 'app-formulario-participante',
  imports: [ReactiveFormsModule, Alerta],
  templateUrl: './formulario-participante.html'
})
export class FormularioParticipante {
  private fb = inject(FormBuilder);
  private participanteService = inject(ParticipanteService);

  registrado = output<void>();

  tipos = TIPOS_PARTICIPANTE;
  guardando = signal(false);
  error = signal('');

  formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    correo: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    tipo: ['', Validators.required]
  });

  esInvalido(campo: 'nombre' | 'correo' | 'tipo') {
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

    this.participanteService.crear(this.formulario.getRawValue()).subscribe({
      next: () => {
        this.guardando.set(false);
        this.formulario.reset();
        this.registrado.emit();
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.mensaje ?? 'No se pudo registrar al participante.');
        this.guardando.set(false);
      }
    });
  }
}