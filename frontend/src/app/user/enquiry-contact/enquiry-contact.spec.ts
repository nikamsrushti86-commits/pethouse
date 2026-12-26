import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnquiryContact } from './enquiry-contact';

describe('EnquiryContact', () => {
  let component: EnquiryContact;
  let fixture: ComponentFixture<EnquiryContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnquiryContact],
    }).compileComponents();

    fixture = TestBed.createComponent(EnquiryContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
