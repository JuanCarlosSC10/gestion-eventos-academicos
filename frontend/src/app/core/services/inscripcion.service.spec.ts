import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { InscripcionService } from './inscripcion.service';
import { Inscrito } from '../models/inscrito';

describe('InscripcionService', () => {
  let service: InscripcionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(InscripcionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe listar los inscritos de un evento', () => {
    const mockInscritos: Inscrito[] = [
      {
        id: 1,
        participanteId: 10,
        nombre: 'Ana Torres',
        correo: 'ana@correo.com',
        tipo: 'Estudiante',
        fechaInscripcion: '2026-12-08T00:00:00',
      },
    ];

    service.listar(3).subscribe((inscritos) => {
      expect(inscritos).toEqual(mockInscritos);
    });

    const req = httpMock.expectOne('/api/eventos/3/inscripciones');
    expect(req.request.method).toBe('GET');
    req.flush(mockInscritos);
  });

  it('debe inscribir un participante en un evento mediante POST', () => {
    service.inscribir(3, 10).subscribe((res) => {
      expect(res).toEqual({ mensaje: 'Inscrito correctamente' });
    });

    const req = httpMock.expectOne('/api/eventos/3/inscripciones');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ participanteId: 10 });
    req.flush({ mensaje: 'Inscrito correctamente' });
  });
});