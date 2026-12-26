
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../../services/services';
import { GuestNavbar } from '../guest-navbar/guest-navbar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GuestNavbar
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  fullName: string = '';
  email: string = '';
  phone: string = '';
  password: string = '';
  confirmPassword: string = '';

  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  agreeTerms: boolean = false;

  successMessage: string = '';
  errorMessage: string = '';

  isLoading: boolean = false;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  registerUser(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (this.isLoading) {
      return;
    }

    if (
      !this.fullName.trim() ||
      !this.email.trim() ||
      !this.phone.trim() ||
      !this.password ||
      !this.confirmPassword
    ) {
      this.errorMessage = 'Please fill all the fields!';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email.trim())) {
      this.errorMessage = 'Please enter a valid email address!';
      return;
    }

    if (!/^\d{10}$/.test(this.phone.trim())) {
      this.errorMessage = 'Please enter a valid 10 digit mobile number!';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must contain at least 6 characters!';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Password and Confirm Password do not match!';
      return;
    }

    if (!this.agreeTerms) {
      this.errorMessage = 'Please accept Terms & Conditions!';
      return;
    }

    const userData = {
      name: this.fullName.trim(),
      email: this.email.trim().toLowerCase(),
      phone: this.phone.trim(),
      password: this.password
    };

    this.isLoading = true;

    this.apiService.register(userData).subscribe({

      next: (response: any) => {

        this.isLoading = false;

        this.successMessage =
          response.message || 'Registration Successful!';

        alert('Registration Successful!');

        this.fullName = '';
        this.email = '';
        this.phone = '';
        this.password = '';
        this.confirmPassword = '';

        this.agreeTerms = false;
        this.showPassword = false;
        this.showConfirmPassword = false;

        this.router.navigate(['/guest/login']);

      },

      error: (error: any) => {

        this.isLoading = false;

        this.errorMessage =
          error.error?.message || 'Registration Failed!';

      }

    });
  }
}
