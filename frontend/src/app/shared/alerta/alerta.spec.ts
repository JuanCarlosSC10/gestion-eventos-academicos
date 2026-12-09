import { render, screen } from '@testing-library/angular';
import { Alerta } from './alerta';

describe('Alerta', () => {
  it('debe mostrar el mensaje y la clase alert-danger por defecto', async () => {
    await render(Alerta, {
      componentInputs: { mensaje: 'Error al guardar el evento' },
    });

    const alerta = screen.getByRole('alert');
    expect(alerta).toHaveTextContent('Error al guardar el evento');
    expect(alerta).toHaveClass('alert-danger');
  });

  it('debe aplicar la clase alert-success cuando tipo es success', async () => {
    await render(Alerta, {
      componentInputs: { mensaje: 'Evento guardado', tipo: 'success' },
    });

    expect(screen.getByRole('alert')).toHaveClass('alert-success');
  });
});