import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VeterinaryDoctors } from './veterinary-doctors';

describe('VeterinaryDoctors', () => {
  let component: VeterinaryDoctors;
  let fixture: ComponentFixture<VeterinaryDoctors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VeterinaryDoctors],
    }).compileComponents();

    fixture = TestBed.createComponent(VeterinaryDoctors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
