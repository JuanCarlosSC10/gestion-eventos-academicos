import { render } from '@testing-library/angular';
import { of } from 'rxjs';
import { FormularioParticipante } from './formulario-participante';
import { ParticipanteService } from '../../../core/services/participante.service';

describe('FormularioParticipante', () => {
  it('debe registrar un participante válido y emitir el evento registrado', async () => {
    const participanteServiceMock = {
      crear: jest.fn().mockReturnValue(
        of({ id: 3, nombre: 'María López', correo: 'maria@correo.com', tipo: 'Estudiante' })
      ),
    };

    const { fixture } = await render(FormularioParticipante, {
      providers: [{ provide: ParticipanteService, useValue: participanteServiceMock }],
    });

    const comp = fixture.componentInstance;
    const emitSpy = jest.spyOn(comp.registrado, 'emit');

    comp.formulario.setValue({
      nombre: 'María López',
      correo: 'maria@correo.com',
      tipo: 'Estudiante',
    });

    comp.guardar();

    expect(participanteServiceMock.crear).toHaveBeenCalledWith({
      nombre: 'María López',
      correo: 'maria@correo.com',
      tipo: 'Estudiante',
    });
    expect(emitSpy).toHaveBeenCalledTimes(1);
  });
});