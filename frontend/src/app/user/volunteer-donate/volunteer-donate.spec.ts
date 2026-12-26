import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VolunteerDonate } from './volunteer-donate';

describe('VolunteerDonate', () => {
  let component: VolunteerDonate;
  let fixture: ComponentFixture<VolunteerDonate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolunteerDonate],
    }).compileComponents();

    fixture = TestBed.createComponent(VolunteerDonate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
