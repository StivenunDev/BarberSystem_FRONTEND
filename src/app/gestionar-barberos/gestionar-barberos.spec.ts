import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionarBarberos } from './gestionar-barberos';

describe('GestionarBarberos', () => {
  let component: GestionarBarberos;
  let fixture: ComponentFixture<GestionarBarberos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionarBarberos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionarBarberos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
