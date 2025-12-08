import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerCortes } from './ver-cortes';

describe('VerCortes', () => {
  let component: VerCortes;
  let fixture: ComponentFixture<VerCortes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerCortes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerCortes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
