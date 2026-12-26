
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { ApiService } from '../../services/services';
import { GuestFooter } from '../guest-footer/guest-footer';

interface Pet {
  _id?: string;
  name: string;
  category: string;
  breed?: string;
  description: string;
  image: string;
  age: string;
  gender: string;
  adoptionStatus?: string;
}

@Component({
  selector: 'app-pet-adoption-center',
  standalone: true,
  imports: [CommonModule, RouterModule, GuestNavbar,GuestFooter],
  templateUrl: './pet-adoption-center.html',
  styleUrl: './pet-adoption-center.css'
})
export class PetAdoptionCenter implements OnInit {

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
  errorMessage: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadAvailablePets();
  }

  // ================= LOAD AVAILABLE PETS =================

  loadAvailablePets(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getPets().subscribe({

      next: (res: any) => {

        console.log('ADOPTION CENTER API RESPONSE:', res);

        let allPets: any[] = [];

        if (Array.isArray(res)) {
          allPets = res;
        }
        else if (Array.isArray(res?.pets)) {
          allPets = res.pets;
        }
        else if (Array.isArray(res?.data)) {
          allPets = res.data;
        }

        // ONLY AVAILABLE PETS
        const availablePets = allPets.filter((pet: any) => {

          return String(pet.adoptionStatus || '')
            .trim()
            .toLowerCase() === 'available';

        });

        // MAP DATABASE PETS TO FRONTEND PETS
        this.pets = availablePets.map((pet: any) => ({

          _id: pet._id,

          name: pet.name || 'Unnamed Pet',

          category: pet.category || 'Other',

          breed: pet.breed || '',

          description:
            pet.description ||
            'This lovely pet is looking for a loving home.',

          image:
            pet.image ||
            'https://placehold.co/600x400?text=Pet+House',

          age: String(pet.age || 'Unknown'),

          gender: pet.gender || 'Unknown',

          adoptionStatus: pet.adoptionStatus

        }));

        console.log('AVAILABLE PETS:', this.pets);

        this.loading = false;

      },

      error: (error: any) => {

        console.error('Available Pets Loading Error:', error);

        this.errorMessage =
          'Unable to load available pets. Please try again.';

        this.loading = false;

      }

    });
  }

  // ================= FILTER PETS =================

  get filteredPets(): Pet[] {

    if (this.selectedCategory === 'All') {
      return this.pets;
    }

    return this.pets.filter(
      pet =>
        pet.category.toLowerCase() ===
        this.selectedCategory.toLowerCase()
    );
  }

  // ================= CATEGORY FILTER =================

  filterPets(category: string): void {

    this.selectedCategory = category;

  }

  // ================= ADOPT PET =================

  adoptPet(pet: Pet): void {

    const result = confirm(
      `Do you want to adopt ${pet.name}?`
    );

    if (result) {

      alert(
        `Thank you for choosing ${pet.name}! Please login to continue.`
      );

    }

  }

}
