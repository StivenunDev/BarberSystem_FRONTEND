import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarCorte } from './registrar-corte';

describe('RegistrarCorte', () => {
  let component: RegistrarCorte;
  let fixture: ComponentFixture<RegistrarCorte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarCorte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarCorte);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
