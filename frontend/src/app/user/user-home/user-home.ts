
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { forkJoin } from 'rxjs';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

// ================= PET INTERFACE =================

interface Pet {
  _id?: string;
  name: string;
  breed: string;
  age: string;
  image: string;
  category: string;
}

// ================= COMPONENT =================

@Component({
  selector: 'app-user-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    UserNavbar,UserFooter
  ],
  templateUrl: './user-home.html',
  styleUrl: './user-home.css'
})

export class UserHome implements OnInit {

  userName: string = 'Pet Lover';

  // ================= DASHBOARD STATS =================

  stats = [
    {
      title: 'Available Pets',
      count: 0,
      icon: '🐶',
      color: '#fff0df'
    },
    {
      title: 'My Requests',
      count: 0,
      icon: '📋',
      color: '#e9f4ff'
    },
    {
      title: 'Approved Requests',
      count: 0,
      icon: '❤️',
      color: '#ffe8eb'
    },
    {
      title: 'Bookings',
      count: 0,
      icon: '🩺',
      color: '#e8f8ef'
    }
  ];

  // ================= LATEST PETS =================

  pets: Pet[] = [];

  // ================= CONSTRUCTOR =================

  constructor(
    private router: Router,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  // ================= NG ON INIT =================

  ngOnInit(): void {
    this.loadUserDetails();
    this.loadDashboardData();
    this.loadAvailablePets();
    this.loadBookingsCount();
  }

  // ================= GET USER ID =================

  getUserId(): string | null {

    const userData = localStorage.getItem('user');

    if (!userData) {
      return null;
    }

    try {
      const user = JSON.parse(userData);

      return user._id || user.id || user.userId || null;

    } catch (error) {

      console.error('User Data Error:', error);

      return null;
    }
  }

  // ================= EXTRACT ARRAY =================

  getArray(response: any, keys: string[]): any[] {

    if (Array.isArray(response)) {
      return response;
    }

    if (!response) {
      return [];
    }

    for (const key of keys) {

      if (Array.isArray(response[key])) {
        return response[key];
      }
    }

    if (response.data && typeof response.data === 'object') {

      if (Array.isArray(response.data)) {
        return response.data;
      }

      for (const key of keys) {

        if (Array.isArray(response.data[key])) {
          return response.data[key];
        }
      }
    }

    return [];
  }

  // ================= LOAD USER DETAILS =================

  loadUserDetails(): void {

    const userData = localStorage.getItem('user');

    if (userData) {

      try {

        const user = JSON.parse(userData);

        this.userName = user.name || 'Pet Lover';

      } catch (error) {

        console.error('User data error:', error);
      }
    }
  }

  // ================= LOAD ADOPTION REQUESTS =================

  loadDashboardData(): void {

    const userId = this.getUserId();

    if (!userId) {
      console.log('User ID not found');
      return;
    }

    this.apiService.getUserAdoptions(userId).subscribe({

      next: (response: any) => {

        console.log('User Adoption Response:', response);

        const requests = this.getArray(
          response,
          ['requests', 'adoptions', 'data']
        );

        this.stats[1].count = requests.length;

        this.stats[2].count = requests.filter(
          (request: any) =>
            String(request.status || '').trim().toLowerCase() === 'approved'
        ).length;

        console.log('My Requests Count:', this.stats[1].count);
        console.log('Approved Requests Count:', this.stats[2].count);

        this.cdr.detectChanges();
      },

      error: (error: any) => {

        console.error('Adoption Requests Error:', error);
      }
    });
  }

  // ================= LOAD AVAILABLE PETS =================

  loadAvailablePets(): void {

    this.apiService.getAllPets().subscribe({

      next: (response: any) => {

        console.log('Available Pets Response:', response);

        const allPets = this.getArray(
          response,
          ['pets', 'data', 'results']
        );

        // Filter only Available pets
        const availablePets = allPets.filter(
          (pet: any) => {

            const status = String(
              pet.adoptionStatus || pet.status || 'Available'
            ).trim().toLowerCase();

            return status === 'available';
          }
        );

        // Update Available Pets count
        this.stats[0].count = availablePets.length;

        // Map backend data to Dashboard pet cards
        const mappedPets: Pet[] = availablePets.map(
          (pet: any) => {

            let petImage = '';

            if (typeof pet.image === 'string') {
              petImage = pet.image;
            } else if (pet.image?.url) {
              petImage = pet.image.url;
            } else if (pet.imageUrl) {
              petImage = pet.imageUrl;
            } else if (pet.photo) {
              petImage = pet.photo;
            }

            return {
              _id: pet._id,

              name: pet.name || 'Pet',

              category: pet.category || pet.type || 'Pet',

              breed: pet.breed || 'Unknown Breed',

              age: pet.age || 'Age not specified',

              image: petImage
            };
          }
        );

        // Show latest 3 pets
        this.pets = mappedPets
          .sort((a: any, b: any) => {
            const dateA = new Date(a.createdAt || 0).getTime();
            const dateB = new Date(b.createdAt || 0).getTime();

            return dateB - dateA;
          })
          .slice(0, 3);

        console.log('Available Pets Count:', this.stats[0].count);

        console.log('Latest Pets Displayed:', this.pets);

        this.cdr.detectChanges();
      },

      error: (error: any) => {

        console.error('Available Pets Error:', error);
      }
    });
  }

  // ================= LOAD BOOKINGS COUNT =================

  loadBookingsCount(): void {

    const userId = this.getUserId();

    if (!userId) {
      console.log('User ID not found');
      return;
    }

    forkJoin({

      veterinary: this.apiService.getUserVeterinary(userId),

      grooming: this.apiService.getUserGroomings(userId)

    }).subscribe({

      next: (response: any) => {

        console.log('Veterinary Booking Response:', response.veterinary);

        console.log('Grooming Booking Response:', response.grooming);

        const veterinaryBookings = this.getArray(
          response.veterinary,
          ['appointments', 'bookings', 'veterinary', 'data', 'requests']
        );

        const groomingBookings = this.getArray(
          response.grooming,
          ['bookings', 'groomings', 'appointments', 'data', 'requests']
        );

        this.stats[3].count =
          veterinaryBookings.length + groomingBookings.length;

        console.log('Total Bookings Count:', this.stats[3].count);

        this.cdr.detectChanges();
      },

      error: (error: any) => {

        console.error('Bookings Count Error:', error);
      }
    });
  }

  // ================= QUICK SERVICES =================

  services = [
    {
      title: 'Adopt a Pet',
      description: 'Find your perfect furry friend.',
      icon: '🐕',
      link: '/user/view-pets-gallery'
    },
    {
      title: 'Veterinary',
      description: 'Book an appointment with doctors.',
      icon: '🩺',
      link: '/user/book-veterinary'
    },
    {
      title: 'Pet Grooming',
      description: 'Give your pet the best care.',
      icon: '✂️',
      link: '/user/book-grooming'
    },
    {
      title: 'Volunteer & Donate',
      description: 'Help animals in need.',
      icon: '💝',
      link: '/user/volunteer-donate'
    }
  ];

  // ================= LOGOUT =================

  logout(): void {

    const confirmLogout = confirm(
      'Are you sure you want to logout?'
    );

    if (confirmLogout) {

      localStorage.removeItem('token');
      localStorage.removeItem('user');

      this.router.navigate(['/guest/login']);
    }
  }

}
