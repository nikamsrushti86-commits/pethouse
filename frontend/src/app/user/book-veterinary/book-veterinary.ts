import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

interface VeterinaryDoctor {
  _id?: string;
  name?: string;
  doctorName?: string;
  specialization?: string;
  qualification?: string;
  experience?: number | string;
  phone?: string;
  email?: string;
  clinicName?: string;
  address?: string;
  image?: string;
}

@Component({
  selector: 'app-book-veterinary',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    UserNavbar,UserFooter
  ],
  templateUrl: './book-veterinary.html',
  styleUrl: './book-veterinary.css'
})
export class BookVeterinary implements OnInit {

  today: string = new Date().toISOString().split('T')[0];

  successMessage: string = '';
  errorMessage: string = '';
  isSubmitting: boolean = false;

  doctors: VeterinaryDoctor[] = [];
  isLoadingDoctors: boolean = false;

  appointment = {
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    petType: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    problem: ''
  };

  constructor(
    private apiService: ApiService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  // LOAD DOCTORS FROM ADMIN
  loadDoctors(): void {

    this.isLoadingDoctors = true;

    this.http.get<any>(
      'http://localhost:5000/api/veterinary/doctors'
    ).subscribe({

      next: (response: any) => {

        console.log('Veterinary API Response:', response);

        let doctorList: any[] = [];

        if (Array.isArray(response)) {
          doctorList = response;
        }
        else if (Array.isArray(response?.doctors)) {
          doctorList = response.doctors;
        }
        else if (Array.isArray(response?.data)) {
          doctorList = response.data;
        }
        else if (Array.isArray(response?.data?.doctors)) {
          doctorList = response.data.doctors;
        }

        // HANDLE BOTH name AND doctorName
        this.doctors = doctorList.map((doc: any) => ({
          ...doc,
          doctorName: doc.doctorName || doc.name || doc.fullName || '',
          specialization: doc.specialization || 'Veterinary Doctor'
        }));

        console.log('Final Doctors List:', this.doctors);

        this.isLoadingDoctors = false;

      },

      error: (error: any) => {

        console.error('Doctors Loading Error:', error);

        this.doctors = [];

        this.errorMessage =
          'Unable to load veterinary doctors!';

        this.isLoadingDoctors = false;

      }

    });

  }

  // BOOK VETERINARY APPOINTMENT
  bookAppointment(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (
      !this.appointment.ownerName ||
      !this.appointment.phone ||
      !this.appointment.email ||
      !this.appointment.petName ||
      !this.appointment.petType ||
      !this.appointment.doctorName ||
      !this.appointment.appointmentDate ||
      !this.appointment.appointmentTime ||
      !this.appointment.problem
    ) {

      this.errorMessage = 'Please fill all fields!';
      return;

    }

    // PHONE VALIDATION
    if (!/^[0-9]{10}$/.test(this.appointment.phone)) {

      this.errorMessage =
        'Please enter valid 10 digit phone number!';

      return;

    }

    // GET LOGGED-IN USER
    const userData = localStorage.getItem('user');

    if (!userData) {

      this.errorMessage =
        'Please login before booking appointment!';

      return;

    }

    let user: any;

    try {

      user = JSON.parse(userData);

    } catch {

      this.errorMessage =
        'Invalid user information. Please login again!';

      return;

    }

    const userId =
      user?._id ||
      user?.id ||
      user?.user?._id;

    if (!userId) {

      this.errorMessage =
        'User ID not found. Please login again!';

      return;

    }

    // APPOINTMENT DATA
    const appointmentData = {
      ...this.appointment,
      userId: userId
    };

    this.isSubmitting = true;

    // SAVE APPOINTMENT
    this.apiService.createVeterinaryAppointment(
      appointmentData
    ).subscribe({

      next: (response: any) => {

        console.log(
          'Veterinary Appointment Saved:',
          response
        );

        this.successMessage =
          'Your Veterinary Appointment Booked Successfully! 🐾';

        this.appointment = {
          ownerName: '',
          phone: '',
          email: '',
          petName: '',
          petType: '',
          doctorName: '',
          appointmentDate: '',
          appointmentTime: '',
          problem: ''
        };

        this.isSubmitting = false;

      },

      error: (error: any) => {

        console.error(
          'Veterinary Booking Error:',
          error
        );

        this.errorMessage =
          error.error?.message ||
          error.error?.error ||
          'Appointment booking failed. Please try again!';

        this.isSubmitting = false;

      }

    });

  }

}