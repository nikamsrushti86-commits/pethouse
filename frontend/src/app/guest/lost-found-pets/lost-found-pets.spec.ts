import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LostFoundPets } from './lost-found-pets';

describe('LostFoundPets', () => {
  let component: LostFoundPets;
  let fixture: ComponentFixture<LostFoundPets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LostFoundPets],
    }).compileComponents();

    fixture = TestBed.createComponent(LostFoundPets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
