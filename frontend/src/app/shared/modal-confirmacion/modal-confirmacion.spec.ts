import { render, screen, fireEvent } from '@testing-library/angular';
import { ModalConfirmacion } from './modal-confirmacion';

describe('ModalConfirmacion', () => {
  it('debe renderizar el título y el mensaje proporcionados', async () => {
    await render(ModalConfirmacion, {
      componentInputs: {
        titulo: 'Eliminar evento',
        mensaje: '¿Seguro que deseas eliminar este evento?',
      },
    });

    expect(screen.getByText('Eliminar evento')).toBeInTheDocument();
    expect(screen.getByText('¿Seguro que deseas eliminar este evento?')).toBeInTheDocument();
  });

  it('debe emitir confirmar y cancelar al pulsar los botones', async () => {
    const onConfirmar = jest.fn();
    const onCancelar = jest.fn();

    await render(ModalConfirmacion, {
      componentInputs: { mensaje: '¿Confirmar acción?' },
      componentOutputs: {
        confirmar: { emit: onConfirmar } as any,
        cancelar: { emit: onCancelar } as any,
      },
    });

    fireEvent.click(screen.getByRole('button', { name: /cancelar/i }));
    expect(onCancelar).toHaveBeenCalledTimes(1);

    const botones = screen.getAllByRole('button');
    fireEvent.click(botones[botones.length - 1]);
    expect(onConfirmar).toHaveBeenCalledTimes(1);
  });
});