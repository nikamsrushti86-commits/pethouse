
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { finalize, timeout } from 'rxjs';
import { UserFooter } from '../user-footer/user-footer';

import { UserNavbar } from '../user-navbar/user-navbar';

@Component({
  selector: 'app-profile',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    UserNavbar,UserFooter
  ],

  templateUrl: './profile.html',
  styleUrl: './profile.css'
})

export class Profile implements OnInit {

  // ================= PROFILE DETAILS =================

  profile: any = {
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    city: '',
    address: '',
    password: '',
    confirmPassword: ''
  };

  // ================= ORIGINAL PROFILE =================

  originalProfile: any = {};

  // ================= MESSAGES =================

  message: string = '';
  messageType: string = '';

  // ================= LOADING =================

  isLoading: boolean = false;

  // ================= API URL =================

  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  // ================= INITIALIZE =================

  ngOnInit(): void {
    this.loadProfile();
  }

  // ================= LOAD PROFILE =================

  loadProfile(): void {

    const userData = localStorage.getItem('user');

    if (!userData) {
      this.message = 'Please login first!';
      this.messageType = 'error';
      return;
    }

    try {

      const user = JSON.parse(userData);

      this.profile = {
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        dob: user.dob ? String(user.dob).substring(0, 10) : '',
        gender: user.gender || '',
        city: user.city || '',
        address: user.address || '',
        password: '',
        confirmPassword: ''
      };

      this.originalProfile = { ...this.profile };

    } catch (error) {

      console.error('Profile Loading Error:', error);

      this.message = 'Unable to load profile details!';
      this.messageType = 'error';

    }
  }

  // ================= SAVE PROFILE =================

  saveProfile(): void {

    if (this.isLoading) {
      return;
    }

    this.message = '';
    this.messageType = '';

    // PASSWORD VALIDATION

    if (
      this.profile.password &&
      this.profile.password !== this.profile.confirmPassword
    ) {

      this.message = 'Passwords do not match!';
      this.messageType = 'error';
      return;

    }

    if (
      this.profile.password &&
      this.profile.password.length < 6
    ) {

      this.message = 'Password must be at least 6 characters!';
      this.messageType = 'error';
      return;

    }

    // GET USER DATA

    const userData = localStorage.getItem('user');

    if (!userData) {

      this.message = 'Please login again!';
      this.messageType = 'error';
      return;

    }

    let user: any;

    try {

      user = JSON.parse(userData);

    } catch (error) {

      console.error('User Data Error:', error);

      this.message = 'Invalid user data!';
      this.messageType = 'error';
      return;

    }

    // GET USER ID

    const userId = user._id || user.id || user.userId;

    if (!userId) {

      this.message = 'User ID not found! Please login again.';
      this.messageType = 'error';
      return;

    }

    // PREPARE PROFILE DATA

    const updatedProfile: any = {

      name: this.profile.name.trim(),
      email: this.profile.email.trim(),
      phone: this.profile.phone.trim(),
      dob: this.profile.dob,
      gender: this.profile.gender,
      city: this.profile.city.trim(),
      address: this.profile.address.trim()

    };

    // PASSWORD ONLY IF ENTERED

    if (this.profile.password) {
      updatedProfile.password = this.profile.password;
    }

    // START LOADING

    this.isLoading = true;

    this.message = '⏳ Saving...';
    this.messageType = 'info';

    // API REQUEST

    this.http.put<any>(
      `${this.apiUrl}/${userId}`,
      updatedProfile
    )
    .pipe(

      // REQUEST TIMEOUT: 15 SECONDS

      timeout(15000),

      // STOP LOADING AFTER RESPONSE OR ERROR

      finalize(() => {
        this.isLoading = false;
      })

    )
    .subscribe({

      // SUCCESS

      next: (response: any) => {

        console.log('Profile Update Response:', response);

        if (response.success === false) {

          this.message =
            response.message || 'Profile Update Failed!';

          this.messageType = 'error';
          return;

        }

        // UPDATE LOCAL STORAGE

        const updatedUser = {
          ...user,
          ...updatedProfile,
          ...(response.user || {})
        };

        // NEVER STORE PASSWORD

        delete updatedUser.password;
        delete updatedUser.confirmPassword;

        localStorage.setItem(
          'user',
          JSON.stringify(updatedUser)
        );

        // CLEAR PASSWORD FIELDS

        this.profile.password = '';
        this.profile.confirmPassword = '';

        // UPDATE ORIGINAL PROFILE

        this.originalProfile = {
          ...this.profile
        };

        // SUCCESS MESSAGE

        this.message =
          response.message || 'Profile Updated Successfully! ❤️';

        this.messageType = 'success';

      },

      // ERROR

      error: (error: any) => {

        console.error('Profile Update Error:', error);

        if (error.name === 'TimeoutError') {

          this.message =
            'Server response timeout! Please check your backend.';

        } else if (error.status === 0) {

          this.message =
            'Backend server is not responding!';

        } else {

          this.message =
            error.error?.message ||
            'Profile Update Failed! Please try again.';

        }

        this.messageType = 'error';

      }

    });

  }

  // ================= CANCEL CHANGES =================

  cancelChanges(): void {

    this.profile = {
      ...this.originalProfile
    };

    this.profile.password = '';
    this.profile.confirmPassword = '';

    this.message = '';
    this.messageType = '';

  }

}
