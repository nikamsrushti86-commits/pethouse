
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { GuestFooter } from '../guest-footer/guest-footer';
// ================= DOCTOR INTERFACE =================

interface Doctor {
  _id?: string;
  name: string;
  specialization: string;
  experience: string;
  qualification: string;
  category: string;
  image: string;
  description: string;
  available: string;
}

// ================= ADMIN DOCTOR INTERFACE =================

interface AdminDoctor {
  _id?: string;
  doctorName: string;
  specialization: string;
  qualification: string;
  experience: number | string;
  phone: string;
  email: string;
  clinicName: string;
  address: string;
  image: string;
}

// ================= COMPONENT =================

@Component({
  selector: 'app-veterinary-doctors',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GuestNavbar,
    GuestFooter
  ],
  templateUrl: './veterinary-doctors.html',
  styleUrl: './veterinary-doctors.css'
})

export class VeterinaryDoctors implements OnInit {

  searchText: string = '';

  selectedCategory: string = 'All';

  isLoadingDoctors: boolean = false;

  categories: string[] = [
    'All',
    'General',
    'Surgery',
    'Dental',
    'Skin Specialist'
  ];

  // Only backend doctors will be displayed
  doctors: Doctor[] = [];

  constructor(private http: HttpClient) {}

  // ================= PAGE INITIALIZATION =================

  ngOnInit(): void {

    this.selectedCategory = 'All';

    this.searchText = '';

    this.loadAdminDoctors();
  }

  // ================= LOAD BACKEND DOCTORS =================

  loadAdminDoctors(): void {

    this.isLoadingDoctors = true;

    this.doctors = [];

    this.http.get<any>(
      'http://localhost:5000/api/veterinary/doctors'
    ).subscribe({

      next: (response: any) => {

        console.log('Backend Doctors Response:', response);

        let adminDoctors: AdminDoctor[] = [];

        if (Array.isArray(response)) {

          adminDoctors = response;

        } else if (Array.isArray(response.doctors)) {

          adminDoctors = response.doctors;

        } else if (Array.isArray(response.data)) {

          adminDoctors = response.data;

        } else if (Array.isArray(response.data?.doctors)) {

          adminDoctors = response.data.doctors;
        }

        // Convert backend doctors into display format
        this.doctors = adminDoctors.map(
          (doctor: AdminDoctor): Doctor => {

            return {

              _id: doctor._id,

              name: doctor.doctorName || 'Doctor',

              specialization:
                doctor.specialization || 'Veterinary Doctor',

              experience:
                doctor.experience
                  ? doctor.experience + ' Years'
                  : 'Experience not specified',

              qualification:
                doctor.qualification || 'Qualification not specified',

              category: this.getCategory(
                doctor.specialization || ''
              ),

              image: this.getDoctorImage(
                doctor.image
              ),

              description:
                'Clinic: ' +
                (doctor.clinicName || 'Pet House Veterinary Clinic') +
                ' | ' +
                (doctor.address || 'Address not specified'),

              available: 'Contact for Availability'
            };
          }
        );

        this.selectedCategory = 'All';

        this.isLoadingDoctors = false;

        console.log('Final Backend Doctors:', this.doctors);
      },

      error: (error: any) => {

        console.error('Backend Doctors Loading Failed:', error);

        // Do not show static doctors on API failure
        this.doctors = [];

        this.isLoadingDoctors = false;
      }
    });
  }

 // ================= DOCTOR IMAGE =================

getDoctorImage(image: string): string {

  if (!image) {
    return 'assets/images/doctor-default.jpg';
  }

  if (
    image.startsWith('http://') ||
    image.startsWith('https://')
  ) {
    return image;
  }

  return 'http://localhost:4200/' + image.replace(/^\/+/, '');
}
  // ================= CATEGORY ASSIGNMENT =================

  getCategory(specialization: string): string {

    const spec = specialization.toLowerCase();

    if (
      spec.includes('surgeon') ||
      spec.includes('surgery')
    ) {
      return 'Surgery';
    }

    if (spec.includes('dental')) {
      return 'Dental';
    }

    if (
      spec.includes('skin') ||
      spec.includes('dermat')
    ) {
      return 'Skin Specialist';
    }

    return 'General';
  }

  // ================= FILTER DOCTORS =================

  get filteredDoctors(): Doctor[] {

    return this.doctors.filter((doctor: Doctor) => {

      const matchesCategory =
        this.selectedCategory === 'All' ||
        doctor.category === this.selectedCategory;

      const search = this.searchText
        .toLowerCase()
        .trim();

      const matchesSearch =
        doctor.name.toLowerCase().includes(search) ||
        doctor.specialization.toLowerCase().includes(search) ||
        doctor.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  // ================= CATEGORY BUTTON CLICK =================

  filterDoctors(category: string): void {

    this.selectedCategory = category;
  }

  // ================= BOOK APPOINTMENT =================

  bookAppointment(doctor: Doctor): void {

    const result = confirm(
      `Do you want to book an appointment with ${doctor.name}?`
    );

    if (result) {

      alert(
        `Thank you! You selected ${doctor.name}.\n\nPlease login or register to continue booking your appointment.`
      );
    }
  }

}
