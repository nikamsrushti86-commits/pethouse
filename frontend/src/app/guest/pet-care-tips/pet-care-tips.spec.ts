import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetCareTips } from './pet-care-tips';

describe('PetCareTips', () => {
  let component: PetCareTips;
  let fixture: ComponentFixture<PetCareTips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetCareTips],
    }).compileComponents();

    fixture = TestBed.createComponent(PetCareTips);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
