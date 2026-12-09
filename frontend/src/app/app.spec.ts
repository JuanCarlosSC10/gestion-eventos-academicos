import { render, screen } from '@testing-library/angular';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  it('debe montar la aplicación con su barra de navegación', async () => {
    await render(App, {
      providers: [provideRouter([])],
    });

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});