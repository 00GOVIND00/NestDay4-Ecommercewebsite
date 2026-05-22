import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productdetaill } from './productdetaill';

describe('Productdetaill', () => {
  let component: Productdetaill;
  let fixture: ComponentFixture<Productdetaill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productdetaill],
    }).compileComponents();

    fixture = TestBed.createComponent(Productdetaill);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
