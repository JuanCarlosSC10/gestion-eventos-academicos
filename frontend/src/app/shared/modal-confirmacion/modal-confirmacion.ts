import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal-confirmacion',
  templateUrl: './modal-confirmacion.html'
})
export class ModalConfirmacion {
  titulo = input('Confirmar');
  mensaje = input.required<string>();

  confirmar = output<void>();
  cancelar = output<void>();
}