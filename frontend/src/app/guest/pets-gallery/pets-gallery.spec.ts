import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetsGallery } from './pets-gallery';

describe('PetsGallery', () => {
  let component: PetsGallery;
  let fixture: ComponentFixture<PetsGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetsGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(PetsGallery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
