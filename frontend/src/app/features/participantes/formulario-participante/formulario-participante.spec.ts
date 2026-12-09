import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioParticipante } from './formulario-participante';

describe('FormularioParticipante', () => {
  let component: FormularioParticipante;
  let fixture: ComponentFixture<FormularioParticipante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioParticipante],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioParticipante);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
