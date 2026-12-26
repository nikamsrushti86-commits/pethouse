
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-enquiry-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,UserNavbar,UserFooter],
  templateUrl: './enquiry-contact.html',
  styleUrl: './enquiry-contact.css'
})
export class EnquiryContact {

  constructor(private apiService: ApiService) {}

  enquiry = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  submitted = false;
  submitting = false;
  errorMessage = '';

  submitEnquiry(): void {

    this.submitted = false;
    this.errorMessage = '';

    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      this.errorMessage = 'Please login first!';
      return;
    }

    let user: any;

    try {
      user = JSON.parse(storedUser);
    } catch {
      this.errorMessage = 'Invalid login session. Please login again!';
      return;
    }

    const userId =
      user?._id ||
      user?.id ||
      user?.user?._id ||
      user?.user?.id;

    if (!userId) {
      this.errorMessage = 'User ID not found. Please login again!';
      return;
    }

    const enquiryData = {
      userId,
      name: this.enquiry.name.trim(),
      email: this.enquiry.email.trim(),
      phone: this.enquiry.phone.trim(),
      subject: this.enquiry.subject,
      message: this.enquiry.message.trim()
    };

    this.submitting = true;

    this.apiService.createEnquiry(enquiryData).subscribe({

      next: (response: any) => {
        this.submitting = false;
        this.submitted = true;

        alert('Your enquiry has been submitted successfully! ❤️');

        this.enquiry = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        };

        console.log('Enquiry Saved:', response);
      },

      error: (error: any) => {
        this.submitting = false;
        console.error('Enquiry Error:', error);

        this.errorMessage =
          error.error?.message || 'Enquiry submission failed!';
      }

    });
  }
}
