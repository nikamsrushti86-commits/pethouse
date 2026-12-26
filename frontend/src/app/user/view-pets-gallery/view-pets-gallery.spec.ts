import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewPetsGallery } from './view-pets-gallery';

describe('ViewPetsGallery', () => {
  let component: ViewPetsGallery;
  let fixture: ComponentFixture<ViewPetsGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPetsGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewPetsGallery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
