import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagePets } from './manage-pets';

describe('ManagePets', () => {
  let component: ManagePets;
  let fixture: ComponentFixture<ManagePets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagePets],
    }).compileComponents();

    fixture = TestBed.createComponent(ManagePets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
