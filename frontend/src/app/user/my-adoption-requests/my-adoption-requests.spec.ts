import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyAdoptionRequests } from './my-adoption-requests';

describe('MyAdoptionRequests', () => {
  let component: MyAdoptionRequests;
  let fixture: ComponentFixture<MyAdoptionRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyAdoptionRequests],
    }).compileComponents();

    fixture = TestBed.createComponent(MyAdoptionRequests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
