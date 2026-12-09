import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ParticipanteService } from './participante.service';
import { Participante, ParticipanteForm } from '../models/participante';

describe('ParticipanteService', () => {
  let service: ParticipanteService;
  let httpMock: HttpTestingController;

  const mockParticipante: Participante = {
    id: 1,
    nombre: 'Ana Torres',
    correo: 'ana@correo.com',
    tipo: 'Estudiante',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ParticipanteService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe listar todos los participantes', () => {
    service.listar().subscribe((participantes) => {
      expect(participantes).toEqual([mockParticipante]);
    });

    const req = httpMock.expectOne('/api/participantes');
    expect(req.request.method).toBe('GET');
    req.flush([mockParticipante]);
  });

  it('debe registrar un nuevo participante mediante POST', () => {
    const form: ParticipanteForm = {
      nombre: 'Ana Torres',
      correo: 'ana@correo.com',
      tipo: 'Estudiante',
    };

    service.crear(form).subscribe((participante) => {
      expect(participante).toEqual(mockParticipante);
    });

    const req = httpMock.expectOne('/api/participantes');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(form);
    req.flush(mockParticipante);
  });
});