import { render, screen } from '@testing-library/angular';
import { of } from 'rxjs';
import { Participantes } from './participantes';
import { ParticipanteService } from '../../../core/services/participante.service';

describe('Participantes (Integración)', () => {
  it('debe listar los participantes registrados al iniciar', async () => {
    const participanteServiceMock = {
      listar: jest.fn().mockReturnValue(
        of([
          { id: 1, nombre: 'Ana Torres', correo: 'ana@correo.com', tipo: 'Estudiante' },
          { id: 2, nombre: 'Carlos Ruiz', correo: 'carlos@correo.com', tipo: 'Docente' },
        ])
      ),
      crear: jest.fn(),
    };

    await render(Participantes, {
      providers: [{ provide: ParticipanteService, useValue: participanteServiceMock }],
    });

    expect(participanteServiceMock.listar).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Ana Torres')).toBeInTheDocument();
    expect(screen.getByText('Carlos Ruiz')).toBeInTheDocument();
  });
});