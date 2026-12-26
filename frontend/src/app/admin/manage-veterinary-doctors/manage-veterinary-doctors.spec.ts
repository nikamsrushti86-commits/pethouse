import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageVeterinaryDoctors } from './manage-veterinary-doctors';

describe('ManageVeterinaryDoctors', () => {
  let component: ManageVeterinaryDoctors;
  let fixture: ComponentFixture<ManageVeterinaryDoctors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageVeterinaryDoctors],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageVeterinaryDoctors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
