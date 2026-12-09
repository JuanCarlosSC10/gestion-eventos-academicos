import { render, screen } from '@testing-library/angular';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { DetalleEvento } from './detalle-evento';
import { EventoService } from '../../../core/services/evento.service';
import { InscripcionService } from '../../../core/services/inscripcion.service';
import { ParticipanteService } from '../../../core/services/participante.service';

describe('DetalleEvento (Integración)', () => {
  const setup = async () => {
    const eventoServiceMock = {
      obtener: jest.fn().mockReturnValue(
        of({
          id: 1,
          nombre: 'Seminario de Arquitectura',
          descripcion: 'Patrones modernos',
          fecha: '2026-12-12T10:00:00',
          lugar: 'Auditorio Central',
          tipo: 'Seminario',
          totalInscritos: 1,
        })
      ),
    };

    const inscripcionServiceMock = {
      listar: jest.fn().mockReturnValue(
        of([
          {
            id: 100,
            participanteId: 1,
            nombre: 'Ana Torres',
            correo: 'ana@correo.com',
            tipo: 'Estudiante',
            fechaInscripcion: '2026-12-08T10:00:00',
          },
        ])
      ),
      inscribir: jest.fn().mockReturnValue(of({})),
    };

    const participanteServiceMock = {
      listar: jest.fn().mockReturnValue(
        of([
          { id: 1, nombre: 'Ana Torres', correo: 'ana@correo.com', tipo: 'Estudiante' },
          { id: 2, nombre: 'Luis Pérez', correo: 'luis@correo.com', tipo: 'Docente' },
        ])
      ),
    };

    const routeMock = {
      snapshot: { paramMap: { get: () => '1' } },
    };

    const view = await render(DetalleEvento, {
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: EventoService, useValue: eventoServiceMock },
        { provide: InscripcionService, useValue: inscripcionServiceMock },
        { provide: ParticipanteService, useValue: participanteServiceMock },
      ],
    });

    return { ...view, inscripcionServiceMock };
  };

  it('debe mostrar el detalle del evento, los inscritos y filtrar disponibles', async () => {
    const { fixture } = await setup();

    expect(screen.getByText('Seminario de Arquitectura')).toBeInTheDocument();
    expect(screen.getByText('Ana Torres')).toBeInTheDocument();
    // Luis Pérez aún no está inscrito, debe estar en disponibles
    expect(fixture.componentInstance.disponibles()).toHaveLength(1);
    expect(fixture.componentInstance.disponibles()[0].nombre).toBe('Luis Pérez');
  });

  it('debe inscribir un participante y recargar la lista de inscritos', async () => {
    const { fixture, inscripcionServiceMock } = await setup();

    fixture.componentInstance.inscribir(2);

    expect(inscripcionServiceMock.inscribir).toHaveBeenCalledWith(1, 2);
    expect(inscripcionServiceMock.listar).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.mensaje()).toBe('Participante inscrito.');
  });
});