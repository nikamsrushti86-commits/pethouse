import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdoptPet } from './adopt-pet';

describe('AdoptPet', () => {
  let component: AdoptPet;
  let fixture: ComponentFixture<AdoptPet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdoptPet],
    }).compileComponents();

    fixture = TestBed.createComponent(AdoptPet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
