import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookGrooming } from './book-grooming';

describe('BookGrooming', () => {
  let component: BookGrooming;
  let fixture: ComponentFixture<BookGrooming>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookGrooming],
    }).compileComponents();

    fixture = TestBed.createComponent(BookGrooming);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
