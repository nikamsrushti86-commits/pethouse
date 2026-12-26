import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageEnquiries } from './manage-enquiries';

describe('ManageEnquiries', () => {
  let component: ManageEnquiries;
  let fixture: ComponentFixture<ManageEnquiries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageEnquiries],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageEnquiries);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
