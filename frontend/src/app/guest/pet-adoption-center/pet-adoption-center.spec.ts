import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetAdoptionCenter } from './pet-adoption-center';

describe('PetAdoptionCenter', () => {
  let component: PetAdoptionCenter;
  let fixture: ComponentFixture<PetAdoptionCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetAdoptionCenter],
    }).compileComponents();

    fixture = TestBed.createComponent(PetAdoptionCenter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
