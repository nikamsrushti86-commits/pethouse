
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-book-grooming',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    UserNavbar,UserFooter
  ],
  templateUrl: './book-grooming.html',
  styleUrl: './book-grooming.css'
})
export class BookGrooming {

  today: string = new Date().toISOString().split('T')[0];

  successMessage = '';
  errorMessage = '';
  isLoading = false;

  grooming = {
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    petType: '',
    service: '',
    date: '',
    time: '',
    instructions: ''
  };

  constructor(private apiService: ApiService) {}

  bookGrooming(): void {

    alert('Book Grooming Button Clicked!');

    this.successMessage = '';
    this.errorMessage = '';

    if (
      !this.grooming.ownerName.trim() ||
      !this.grooming.phone.trim() ||
      !this.grooming.email.trim() ||
      !this.grooming.petName.trim() ||
      !this.grooming.petType ||
      !this.grooming.service ||
      !this.grooming.date ||
      !this.grooming.time
    ) {
      this.errorMessage = 'Please fill all required details.';
      return;
    }

    if (!/^[0-9]{10}$/.test(this.grooming.phone)) {
      this.errorMessage = 'Please enter a valid 10 digit mobile number.';
      return;
    }

    const userData = localStorage.getItem('user');

    if (!userData) {
      this.errorMessage = 'Please login first.';
      return;
    }

    let user: any;

    try {
      user = JSON.parse(userData);
    } catch {
      this.errorMessage = 'Invalid user data. Please login again.';
      return;
    }

    const userId = user._id || user.id || user.userId;

    if (!userId) {
      this.errorMessage = 'User ID not found. Please login again.';
      return;
    }

    const bookingData = {
      ...this.grooming,
      userId: userId
    };

    console.log('Sending Booking Data:', bookingData);

    this.isLoading = true;

    this.apiService.createGrooming(bookingData).subscribe({

      next: (response: any) => {

        this.isLoading = false;

        this.successMessage =
          response.message || 'Grooming Appointment Booked Successfully! ❤️';

        this.errorMessage = '';

        alert('Grooming Appointment Booked Successfully! ❤️');

        console.log('Booking Saved:', response);

        this.grooming = {
          ownerName: '',
          phone: '',
          email: '',
          petName: '',
          petType: '',
          service: '',
          date: '',
          time: '',
          instructions: ''
        };
      },

      error: (error: any) => {

        this.isLoading = false;

        console.error('Booking Error:', error);

        this.errorMessage =
          error.error?.error ||
          error.error?.message ||
          'Booking failed. Please try again.';

        alert(this.errorMessage);
      }

    });
  }
}
