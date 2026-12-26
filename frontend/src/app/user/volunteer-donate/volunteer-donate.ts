
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';


@Component({
  selector: 'app-volunteer-donate',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,UserNavbar,UserFooter],
  templateUrl: './volunteer-donate.html',
  styleUrl: './volunteer-donate.css'
})
export class VolunteerDonate {

  constructor(private apiService: ApiService) {}

  volunteerSuccess = '';
  volunteerError = '';
  donationSuccess = '';
  donationError = '';

  loadingVolunteer = false;
  loadingDonation = false;

  volunteer = {
    fullName: '',
    email: '',
    phone: '',
    activity: '',
    availability: '',
    message: ''
  };

  donation = {
    donorName: '',
    email: '',
    phone: '',
    amount: '',
    purpose: '',
    message: ''
  };

  // GET LOGGED-IN USER ID
  getUserId(): string {
    const userData = localStorage.getItem('user');

    console.log('LOCAL STORAGE USER:', userData);

    if (!userData) {
      return '';
    }

    try {
      const user = JSON.parse(userData);
      return user._id || user.id || user.userId || '';
    } catch (error) {
      console.error('USER DATA ERROR:', error);
      return '';
    }
  }

  // VOLUNTEER FORM SUBMISSION
  submitVolunteer(): void {

    console.log('VOLUNTEER BUTTON CLICKED');

    this.volunteerSuccess = '';
    this.volunteerError = '';

    if (this.loadingVolunteer) {
      return;
    }

    const userId = this.getUserId();

    if (!userId) {
      this.volunteerError = 'Please login first!';
      return;
    }

    if (
      !this.volunteer.fullName.trim() ||
      !this.volunteer.email.trim() ||
      !this.volunteer.phone.trim() ||
      !this.volunteer.activity.trim() ||
      !this.volunteer.availability.trim()
    ) {
      this.volunteerError = 'Please fill all required fields!';
      return;
    }

    if (!/^[0-9]{10}$/.test(this.volunteer.phone)) {
      this.volunteerError =
        'Please enter a valid 10 digit phone number!';
      return;
    }

    const volunteerData = {
      ...this.volunteer,
      userId
    };

    console.log('SENDING VOLUNTEER DATA:', volunteerData);

    this.loadingVolunteer = true;

    this.apiService.registerVolunteer(volunteerData).subscribe({

      next: (response: any) => {

        console.log('VOLUNTEER SAVED:', response);

        this.volunteerSuccess =
          'Your volunteer form has been submitted successfully! ❤️';

        this.volunteer = {
          fullName: '',
          email: '',
          phone: '',
          activity: '',
          availability: '',
          message: ''
        };

        this.loadingVolunteer = false;
      },

      error: (error: any) => {

        console.error('VOLUNTEER API ERROR:', error);

        this.volunteerError =
          error.error?.error ||
          error.error?.message ||
          'Volunteer Registration Failed!';

        this.loadingVolunteer = false;
      }
    });
  }

  // DONATION FORM SUBMISSION
  submitDonation(): void {

    console.log('DONATION BUTTON CLICKED');

    this.donationSuccess = '';
    this.donationError = '';

    if (this.loadingDonation) {
      return;
    }

    const userId = this.getUserId();

    if (!userId) {
      this.donationError = 'Please login first!';
      return;
    }

    if (
      !this.donation.donorName.trim() ||
      !this.donation.email.trim() ||
      !this.donation.phone.trim() ||
      !this.donation.amount ||
      !this.donation.purpose.trim()
    ) {
      this.donationError = 'Please fill all required fields!';
      return;
    }

    if (!/^[0-9]{10}$/.test(this.donation.phone)) {
      this.donationError =
        'Please enter a valid 10 digit phone number!';
      return;
    }

    const donationData = {
      ...this.donation,
      userId,
      amount: Number(this.donation.amount)
    };

    if (
      !Number.isFinite(donationData.amount) ||
      donationData.amount < 1
    ) {
      this.donationError = 'Please enter a valid donation amount!';
      return;
    }

    console.log('SENDING DONATION DATA:', donationData);

    this.loadingDonation = true;

    this.apiService.submitDonation(donationData).subscribe({

      next: (response: any) => {

        console.log('DONATION SAVED:', response);

        this.donationSuccess =
          'Your donation details have been submitted successfully! ❤️';

        this.donation = {
          donorName: '',
          email: '',
          phone: '',
          amount: '',
          purpose: '',
          message: ''
        };

        this.loadingDonation = false;
      },

      error: (error: any) => {

        console.error('DONATION API ERROR:', error);

        this.donationError =
          error.error?.error ||
          error.error?.message ||
          'Donation Submission Failed!';

        this.loadingDonation = false;
      }
    });
  }
}
