import { render, screen, fireEvent } from '@testing-library/angular';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
  it('debe mostrar el título institucional y los enlaces de navegación', async () => {
    await render(Navbar, {
      providers: [provideRouter([])],
    });

    expect(screen.getByText(/Eventos Académicos/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Eventos$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Participantes$/i })).toBeInTheDocument();
  });

  it('debe abrir y cerrar el menú móvil correctamente', async () => {
    const { fixture } = await render(Navbar, {
      providers: [provideRouter([])],
    });

    const comp = fixture.componentInstance;
    expect(comp.menuAbierto()).toBe(false);

    fireEvent.click(screen.getByRole('button', { name: /Abrir menú/i }));
    expect(comp.menuAbierto()).toBe(true);

    comp.cerrarMenu();
    expect(comp.menuAbierto()).toBe(false);
  });
});