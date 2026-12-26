
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

interface Pet {
  _id: string;
  name: string;
  category: string;
  breed: string;
  age: string;
  gender: string;
  image: string;
  description: string;
  status: string;
  location: string;
}

@Component({
  selector: 'app-view-pets-gallery',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    UserNavbar,UserFooter
  ],
  templateUrl: './view-pets-gallery.html',
  styleUrl: './view-pets-gallery.css'
})
export class ViewPetsGallery implements OnInit {

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  searchText = '';
  selectedCategory = 'All';
  loading = false;

  categories = ['All', 'Dog', 'Cat', 'Rabbit', 'Bird'];

  pets: Pet[] = [];

  ngOnInit(): void {
    this.loadPets();
  }

  // LOAD PETS FROM DATABASE
  loadPets(): void {

    this.loading = true;
    this.pets = [];

    this.apiService.getPets()
      .pipe(
        finalize(() => {
          this.loading = false;
          console.log('Loading Finished:', this.loading);
        })
      )
      .subscribe({

        next: (response: any) => {

          console.log('User Gallery API Response:', response);

          let petList: any[] = [];

          if (Array.isArray(response)) {
            petList = response;
          }
          else if (Array.isArray(response?.pets)) {
            petList = response.pets;
          }
          else if (Array.isArray(response?.data)) {
            petList = response.data;
          }
          else if (Array.isArray(response?.data?.pets)) {
            petList = response.data.pets;
          }
          else if (Array.isArray(response?.results)) {
            petList = response.results;
          }

          this.pets = petList.map((pet: any) => ({
            _id: pet._id || '',
            name: pet.name || '',
            category: pet.category || '',
            breed: pet.breed || '',
            age: pet.age || '',
            gender: pet.gender || '',

            image:
              typeof pet.image === 'string'
                ? pet.image
                : (pet.image?.url || pet.imageUrl || pet.photo || ''),

            description: pet.description || '',

            status: pet.adoptionStatus || pet.status || 'Available',

            location: pet.location || ''
          }));

          console.log('Gallery Pets Count:', this.pets.length);
          console.log('Gallery Pets:', this.pets);
        },

        error: (error: any) => {

          console.error('Pets Loading Error:', error);

          this.pets = [];

          alert('Unable to load pets from database!');
        }

      });
  }

  // IMAGE ERROR
  onImageError(pet: Pet): void {
    pet.image = '';
  }

  // SEARCH AND CATEGORY FILTER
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

  // CATEGORY FILTER
  filterPets(category: string): void {
    this.selectedCategory = category;
  }

  // CLEAR FILTERS
  clearFilters(): void {
    this.searchText = '';
    this.selectedCategory = 'All';
  }

  // ADOPT PET
  adoptPet(pet: Pet): void {

    if (!pet._id) {
      alert('Pet ID not found!');
      return;
    }

    if (pet.status !== 'Available') {
      alert('This pet is not available for adoption!');
      return;
    }

    const userData = localStorage.getItem('user');

    if (!userData) {
      alert('Please login first!');
      this.router.navigate(['/guest/login']);
      return;
    }

    this.router.navigate(
      ['/user/adopt-pet'],
      {
        queryParams: {
          petId: pet._id
        }
      }
    );
  }

}
