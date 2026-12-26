import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookVeterinary } from './book-veterinary';

describe('BookVeterinary', () => {
  let component: BookVeterinary;
  let fixture: ComponentFixture<BookVeterinary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookVeterinary],
    }).compileComponents();

    fixture = TestBed.createComponent(BookVeterinary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
