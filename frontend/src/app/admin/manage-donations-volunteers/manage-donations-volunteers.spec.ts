import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageDonationsVolunteers } from './manage-donations-volunteers';

describe('ManageDonationsVolunteers', () => {
  let component: ManageDonationsVolunteers;
  let fixture: ComponentFixture<ManageDonationsVolunteers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageDonationsVolunteers],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageDonationsVolunteers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
