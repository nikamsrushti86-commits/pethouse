
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { ApiService } from '../../services/services';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GuestNavbar
  ],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})
export class ContactUs {

  contact = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  sendMessage(): void {

    if (this.isLoading) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';

    // Validate empty fields
    if (
      !this.contact.name.trim() ||
      !this.contact.email.trim() ||
      !this.contact.phone.trim() ||
      !this.contact.subject.trim() ||
      !this.contact.message.trim()
    ) {
      this.errorMessage = 'Please fill all fields!';
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.contact.email.trim())) {
      this.errorMessage = 'Please enter a valid email address!';
      return;
    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(this.contact.phone.trim())) {
      this.errorMessage = 'Please enter a valid 10 digit phone number!';
      return;
    }

    this.isLoading = true;

    const enquiryData = {
      name: this.contact.name.trim(),
      email: this.contact.email.trim(),
      phone: this.contact.phone.trim(),
      subject: this.contact.subject.trim(),
      message: this.contact.message.trim()
    };

    console.log('Sending Enquiry:', enquiryData);

    this.apiService.createEnquiry(enquiryData).subscribe({

      // SUCCESS
      next: (response: any) => {

        console.log('Enquiry Success:', response);

        this.isLoading = false;

        this.successMessage =
          response.message || 'Enquiry Submitted Successfully! ❤️';

        this.errorMessage = '';

        // Clear form
        this.contact = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        };

        this.cdr.detectChanges();
      },

      // ERROR
      error: (error: any) => {

        console.error('Enquiry Error:', error);

        this.isLoading = false;

        this.errorMessage =
          error.error?.message ||
          error.error?.error ||
          'Failed to send message. Please try again!';

        this.successMessage = '';

        this.cdr.detectChanges();
      }

    });
  }
}
