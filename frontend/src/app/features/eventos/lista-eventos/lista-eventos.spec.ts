import { render, screen, fireEvent } from '@testing-library/angular';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ListaEventos } from './lista-eventos';
import { EventoService } from '../../../core/services/evento.service';
import { Evento } from '../../../core/models/evento';

describe('ListaEventos (Integración)', () => {
  const mockEventos: Evento[] = [
    {
      id: 1,
      nombre: 'Taller de Backend',
      descripcion: 'API con .NET',
      fecha: '2026-12-15T10:00:00',
      lugar: 'Auditorio Principal',
      tipo: 'Taller',
      totalInscritos: 3,
    },
    {
      id: 2,
      nombre: 'Conferencia de IA',
      descripcion: 'Modelos modernos',
      fecha: '2026-12-20T16:00:00',
      lugar: 'Sala Magna',
      tipo: 'Conferencia',
      totalInscritos: 10,
    },
  ];

  const crearMockService = () => ({
    listar: jest.fn().mockReturnValue(of(mockEventos)),
    eliminar: jest.fn().mockReturnValue(of(void 0)),
  });

  it('debe cargar y mostrar los eventos iniciales', async () => {
    const eventoServiceMock = crearMockService();

    await render(ListaEventos, {
      providers: [
        provideRouter([]),
        { provide: EventoService, useValue: eventoServiceMock },
      ],
    });

    expect(eventoServiceMock.listar).toHaveBeenCalledWith('');
    expect(screen.getByText('Taller de Backend')).toBeInTheDocument();
    expect(screen.getByText('Conferencia de IA')).toBeInTheDocument();
  });

  it('debe filtrar eventos al seleccionar una píldora de tipo', async () => {
    const eventoServiceMock = crearMockService();

    await render(ListaEventos, {
      providers: [
        provideRouter([]),
        { provide: EventoService, useValue: eventoServiceMock },
      ],
    });

    fireEvent.click(screen.getByRole('button', { name: 'Taller' }));

    expect(screen.getByText('Taller de Backend')).toBeInTheDocument();
    expect(screen.queryByText('Conferencia de IA')).not.toBeInTheDocument();
  });

  it('debe mostrar alerta de error si falla la carga de eventos', async () => {
    const eventoServiceMock = {
      listar: jest.fn().mockReturnValue(throwError(() => new Error('Error de red'))),
      eliminar: jest.fn(),
    };

    await render(ListaEventos, {
      providers: [
        provideRouter([]),
        { provide: EventoService, useValue: eventoServiceMock },
      ],
    });

    expect(screen.getByRole('alert')).toHaveTextContent(/No se pudieron cargar los eventos/i);
  });
});