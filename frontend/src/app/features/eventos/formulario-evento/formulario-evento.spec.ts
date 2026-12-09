import { render, screen, fireEvent } from '@testing-library/angular';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { FormularioEvento } from './formulario-evento';
import { EventoService } from '../../../core/services/evento.service';

describe('FormularioEvento (Integración)', () => {
  const setup = async (paramId: string | null = null) => {
    const eventoServiceMock = {
      obtener: jest.fn().mockReturnValue(
        of({
          id: 5,
          nombre: 'Seminario Cloud',
          tipo: 'Seminario',
          fecha: '2026-12-18T09:00:00',
          lugar: 'Lab 4',
          descripcion: 'Docker y Azure',
          totalInscritos: 2,
        })
      ),
      crear: jest.fn().mockReturnValue(of({ id: 10 })),
      actualizar: jest.fn().mockReturnValue(of(void 0)),
    };

    const routeMock = {
      snapshot: {
        paramMap: {
          get: () => paramId,
        },
      },
    };

    const view = await render(FormularioEvento, {
      providers: [
        provideRouter([]),
        { provide: EventoService, useValue: eventoServiceMock },
        { provide: ActivatedRoute, useValue: routeMock },
      ],
    });

    const router = view.fixture.debugElement.injector.get(Router);
    jest.spyOn(router, 'navigate').mockResolvedValue(true);

    return { ...view, eventoServiceMock, router };
  };

  it('debe crear un nuevo evento cuando el formulario es válido', async () => {
    const { fixture, eventoServiceMock, router } = await setup(null);
    const comp = fixture.componentInstance;

    comp.formulario.setValue({
      nombre: 'Taller de Testing',
      tipo: 'Taller',
      fecha: '2026-12-22T15:00',
      lugar: 'Aula 301',
      descripcion: 'Pruebas con Jest',
    });

    comp.guardar();

    expect(eventoServiceMock.crear).toHaveBeenCalledWith({
      nombre: 'Taller de Testing',
      tipo: 'Taller',
      fecha: '2026-12-22T15:00',
      lugar: 'Aula 301',
      descripcion: 'Pruebas con Jest',
    });
    expect(router.navigate).toHaveBeenCalledWith(['/eventos'], {
      state: { mensaje: 'Evento registrado.' },
    });
  });

  it('no debe enviar el formulario si los campos obligatorios están vacíos', async () => {
    const { fixture, eventoServiceMock } = await setup(null);
    fixture.componentInstance.guardar();

    expect(eventoServiceMock.crear).not.toHaveBeenCalled();
    expect(fixture.componentInstance.formulario.invalid).toBe(true);
  });

  it('debe cargar los datos del evento existente cuando recibe un id en la ruta', async () => {
    const { fixture, eventoServiceMock } = await setup('5');

    expect(eventoServiceMock.obtener).toHaveBeenCalledWith(5);
    expect(fixture.componentInstance.formulario.value.nombre).toBe('Seminario Cloud');
  });
});