import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageAdoptionReduests } from './manage-adoption-reduests';

describe('ManageAdoptionReduests', () => {
  let component: ManageAdoptionReduests;
  let fixture: ComponentFixture<ManageAdoptionReduests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageAdoptionReduests],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageAdoptionReduests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
