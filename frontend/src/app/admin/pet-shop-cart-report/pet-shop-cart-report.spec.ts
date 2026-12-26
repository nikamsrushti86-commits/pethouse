import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetShopCartReport } from './pet-shop-cart-report';

describe('PetShopCartReport', () => {
  let component: PetShopCartReport;
  let fixture: ComponentFixture<PetShopCartReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetShopCartReport],
    }).compileComponents();

    fixture = TestBed.createComponent(PetShopCartReport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
