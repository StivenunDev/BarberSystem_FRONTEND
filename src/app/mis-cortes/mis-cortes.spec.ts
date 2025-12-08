import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisCortes } from './mis-cortes';

describe('MisCortes', () => {
  let component: MisCortes;
  let fixture: ComponentFixture<MisCortes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisCortes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisCortes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
