
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../../services/services';
import { GuestNavbar } from '../guest-navbar/guest-navbar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GuestNavbar
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  showPassword: boolean = false;
  rememberMe: boolean = false;

  successMessage: string = '';
  errorMessage: string = '';

  // Loading property
  isLoading: boolean = false;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  // Show / Hide Password
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // Login Function
  loginUser(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter email and password!';
      return;
    }

    if (this.isLoading) {
      return;
    }

    const loginData = {
      email: this.email.trim().toLowerCase(),
      password: this.password
    };

    this.isLoading = true;

    this.apiService.login(loginData).subscribe({

      next: (response: any) => {

        this.isLoading = false;

        if (!response.token || !response.user) {
          this.errorMessage = 'Invalid login response from server!';
          return;
        }

        localStorage.setItem('token', response.token);

        localStorage.setItem(
          'user',
          JSON.stringify(response.user)
        );

        this.successMessage = 'Login Successful!';

        if (response.user.role === 'admin') {

          this.router.navigate(['/admin/dashboard']);

        }
        else if (response.user.role === 'user') {

          this.router.navigate(['/user']);

        }
        else {

          this.errorMessage = 'Invalid user role!';

          localStorage.removeItem('token');
          localStorage.removeItem('user');

        }

      },

      error: (error: any) => {

        this.isLoading = false;

        this.errorMessage =
          error.error?.message || 'Login Failed!';

      }

    });
  }
}
