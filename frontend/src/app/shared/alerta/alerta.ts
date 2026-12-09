import { Component, input } from '@angular/core';

@Component({
  selector: 'app-alerta',
  template: `
    <div class="alert alert-{{ tipo() }}" role="alert">
      <i class="fas fa-info-circle me-2"></i>{{ mensaje() }}
    </div>
  `
})
export class Alerta {
  mensaje = input.required<string>();
  tipo = input<'success' | 'danger'>('danger');
}