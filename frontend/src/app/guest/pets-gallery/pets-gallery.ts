
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

import { ApiService } from '../../services/services';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { GuestFooter } from '../guest-footer/guest-footer';

interface Pet {
  _id: string;
  name: string;
  category: string;
  breed: string;
  description: string;
  image: string;
  age: string;
  gender: string;
  status: string;
  adoptionStatus?: string;
  location?: string;
}

@Component({
  selector: 'app-pets-gallery',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GuestNavbar,
    GuestFooter
  ],
  templateUrl: './pets-gallery.html',
  styleUrl: './pets-gallery.css'
})
export class PetsGallery implements OnInit {

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  searchText: string = '';

  // Page open zalyavar All automatically selected
  selectedCategory: string = 'All';

  categories: string[] = [
    'All',
    'Dog',
    'Cat',
    'Rabbit',
    'Bird'
  ];

  pets: Pet[] = [];

  loading: boolean = false;

  ngOnInit(): void {
    this.loadPets();
  }

  // GET PETS FROM MONGODB
  loadPets(): void {

    this.loading = true;

    this.apiService.getPets().subscribe({

      next: (response: any) => {

        console.log('Guest Pets API Response:', response);

        let petList: any[] = [];

        if (Array.isArray(response)) {
          petList = response;
        } else if (Array.isArray(response?.pets)) {
          petList = response.pets;
        } else if (Array.isArray(response?.data)) {
          petList = response.data;
        } else if (Array.isArray(response?.results)) {
          petList = response.results;
        }

        this.pets = petList.map((pet: any) => ({
          _id: pet._id || '',
          name: pet.name || '',
          category: pet.category || '',
          breed: pet.breed || '',
          description: pet.description || '',

          image:
            typeof pet.image === 'string'
              ? pet.image
              : (pet.image?.url || pet.imageUrl || pet.photo || ''),

          age: pet.age || '',
          gender: pet.gender || '',

          status: pet.adoptionStatus || pet.status || 'Available',
          adoptionStatus: pet.adoptionStatus || '',
          location: pet.location || ''
        }));

        // All selected by default
        this.selectedCategory = 'All';
        this.searchText = '';

        this.loading = false;

        console.log('Pets Count:', this.pets.length);
        console.log('Filtered Pets:', this.filteredPets);
        console.log('Loading:', this.loading);
      },

      error: (error: any) => {

        console.error('Pets Loading Error:', error);

        this.pets = [];
        this.loading = false;

      }

    });
  }

  // SEARCH + CATEGORY FILTER
  get filteredPets(): Pet[] {

    const search = this.searchText.toLowerCase().trim();

    return this.pets.filter((pet: Pet) => {

      const matchesCategory =
        this.selectedCategory === 'All' ||
        pet.category.toLowerCase() ===
        this.selectedCategory.toLowerCase();

      const matchesSearch =
        pet.name.toLowerCase().includes(search) ||
        pet.category.toLowerCase().includes(search) ||
        pet.breed.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;

    });
  }

  // CATEGORY BUTTON
  filterPets(category: string): void {
    this.selectedCategory = category;
  }

  // CLEAR FILTERS
  clearFilters(): void {
    this.searchText = '';
    this.selectedCategory = 'All';
  }

  // IMAGE ERROR
  onImageError(pet: Pet): void {
    console.log('Pet Image Not Found:', pet.image);
    pet.image = '';
  }

  // ADOPT PET
  adoptPet(pet: Pet): void {

    if (!pet._id) {
      alert('Pet ID not found. Please refresh the page.');
      return;
    }

    if (pet.status !== 'Available') {
      alert('Sorry! This pet is not available for adoption.');
      return;
    }

    const userData = localStorage.getItem('user');

    if (!userData) {
      alert('Please login first to adopt a pet!');
      this.router.navigate(['/guest/login']);
      return;
    }

    const result = confirm(
      `Do you want to adopt ${pet.name}?`
    );

    if (result) {
      this.router.navigate(['/user/adopt-pet'], {
        queryParams: {
          petId: pet._id
        }
      });
    }
  }

}
