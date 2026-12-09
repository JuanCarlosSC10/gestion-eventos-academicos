import { render, screen, fireEvent } from '@testing-library/angular';
import { provideRouter } from '@angular/router';
import { TarjetaEvento } from './tarjeta-evento';
import { Evento } from '../../../core/models/evento';

describe('TarjetaEvento', () => {
  const mockEvento: Evento = {
    id: 1,
    nombre: 'Taller de Backend',
    descripcion: 'API REST con .NET 10',
    fechaHora: '2026-12-15T10:30:00',
    lugar: 'Auditorio Principal',
    tipo: 'Taller',
    totalInscritos: 4,
  };

  it('debe mostrar los datos del evento correctamente', async () => {
    await render(TarjetaEvento, {
      providers: [provideRouter([])],
      componentInputs: { evento: mockEvento },
    });

    expect(screen.getByText('Taller de Backend')).toBeInTheDocument();
    expect(screen.getByText('Taller')).toBeInTheDocument();
    expect(screen.getByText(/Auditorio Principal/)).toBeInTheDocument();
    expect(screen.getByText(/4 inscritos/)).toBeInTheDocument();
  });

  it('debe emitir el evento al hacer clic en el botón eliminar', async () => {
    const onEliminar = jest.fn();

    await render(TarjetaEvento, {
      providers: [provideRouter([])],
      componentInputs: { evento: mockEvento },
      componentOutputs: { eliminar: { emit: onEliminar } as any },
    });

    const botones = screen.getAllByRole('button');
    fireEvent.click(botones[botones.length - 1]);
    expect(onEliminar).toHaveBeenCalledWith(mockEvento);
  });
});