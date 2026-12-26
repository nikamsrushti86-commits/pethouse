import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserPetShop } from './user-pet-shop';

describe('UserPetShop', () => {
  let component: UserPetShop;
  let fixture: ComponentFixture<UserPetShop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserPetShop],
    }).compileComponents();

    fixture = TestBed.createComponent(UserPetShop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
