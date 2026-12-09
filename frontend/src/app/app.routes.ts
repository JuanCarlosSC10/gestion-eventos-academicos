import { Routes } from '@angular/router';
import { ListaEventos } from './features/eventos/lista-eventos/lista-eventos';
import { FormularioEvento } from './features/eventos/formulario-evento/formulario-evento';
import { DetalleEvento } from './features/eventos/detalle-evento/detalle-evento';
import { Participantes } from './features/participantes/participantes/participantes';

export const routes: Routes = [
  { path: '', redirectTo: 'eventos', pathMatch: 'full' },
  { path: 'eventos', component: ListaEventos, title: 'Eventos' },
  { path: 'eventos/nuevo', component: FormularioEvento, title: 'Nuevo evento' },
  { path: 'eventos/:id/editar', component: FormularioEvento, title: 'Editar evento' },
  { path: 'eventos/:id', component: DetalleEvento, title: 'Detalle del evento' },
  { path: 'participantes', component: Participantes, title: 'Participantes' },
  { path: '**', redirectTo: 'eventos' }
];