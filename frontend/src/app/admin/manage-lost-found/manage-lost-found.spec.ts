import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageLostFound } from './manage-lost-found';

describe('ManageLostFound', () => {
  let component: ManageLostFound;
  let fixture: ComponentFixture<ManageLostFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageLostFound],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageLostFound);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
