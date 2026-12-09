import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EventoService } from './evento.service';
import { Evento, EventoForm } from '../models/evento';

describe('EventoService', () => {
  let service: EventoService;
  let httpMock: HttpTestingController;

  const mockEvento: Evento = {
    id: 1,
    nombre: 'Taller de Angular',
    descripcion: 'Componentes y Signals',
    fechaHora: '2026-12-15T10:00:00',
    lugar: 'Auditorio Principal',
    tipo: 'Taller',
    totalInscritos: 5,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EventoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe listar los eventos enviando el parámetro buscar', () => {
    service.listar('Angular').subscribe((eventos) => {
      expect(eventos).toEqual([mockEvento]);
    });

    const req = httpMock.expectOne('/api/eventos?buscar=Angular');
    expect(req.request.method).toBe('GET');
    req.flush([mockEvento]);
  });

  it('debe obtener un evento por su id', () => {
    service.obtener(1).subscribe((evento) => {
      expect(evento).toEqual(mockEvento);
    });

    const req = httpMock.expectOne('/api/eventos/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockEvento);
  });

  it('debe crear un nuevo evento mediante POST', () => {
    const form: EventoForm = {
      nombre: 'Taller de Angular',
      descripcion: 'Componentes y Signals',
      fechaHora: '2026-12-15T10:00:00',
      lugar: 'Auditorio Principal',
      tipo: 'Taller',
    };

    service.crear(form).subscribe((evento) => {
      expect(evento.id).toBe(1);
    });

    const req = httpMock.expectOne('/api/eventos');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(form);
    req.flush(mockEvento);
  });

  it('debe actualizar un evento existente mediante PUT', () => {
    const form: EventoForm = {
      nombre: 'Taller Actualizado',
      descripcion: '',
      fechaHora: '2026-12-15T10:00:00',
      lugar: 'Laboratorio 2',
      tipo: 'Taller',
    };

    service.actualizar(1, form).subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne('/api/eventos/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(form);
    req.flush(null);
  });

  it('debe eliminar un evento mediante DELETE', () => {
    service.eliminar(1).subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne('/api/eventos/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});