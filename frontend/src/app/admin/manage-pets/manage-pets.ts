
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/services';

interface Pet {
  _id: string;
  name: string;
  breed: string;
  category: string;
  age: string;
  gender: string;
  description: string;
  location: string;
  adoptionStatus: string;
  status?: string;
  image: string;
}

@Component({
  selector: 'app-manage-pets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './manage-pets.html',
  styleUrl: './manage-pets.css'
})
export class ManagePets implements OnInit {

  searchText = '';

  pets: Pet[] = [];

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPets();
  }

  // Available Pets Count
  get availablePetsCount(): number {
    return this.pets.filter(
      pet => pet.adoptionStatus === 'Available'
    ).length;
  }

  // Adopted Pets Count
  get adoptedPetsCount(): number {
    return this.pets.filter(
      pet => pet.adoptionStatus === 'Adopted'
    ).length;
  }

  // Fetch Pets From MongoDB
  loadPets(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getPets().subscribe({

      next: (response: any) => {

        console.log('API Response:', response);

        const petList = response.pets || response;

        this.pets = petList.map((pet: any) => ({
          ...pet,
          status: pet.adoptionStatus
        }));

        this.loading = false;

        console.log('Pets Loaded:', this.pets);
        console.log('Loading:', this.loading);

        // Refresh Angular UI
        this.cdr.detectChanges();

      },

      error: (error: any) => {

        console.error('Get Pets Error:', error);

        this.loading = false;
        this.errorMessage = 'Unable to load pets!';

        this.cdr.detectChanges();

      }

    });

  }

  // Search Pets
  get filteredPets(): Pet[] {

    const search = this.searchText.toLowerCase();

    return this.pets.filter(pet =>
      pet.name.toLowerCase().includes(search) ||
      pet.breed.toLowerCase().includes(search) ||
      pet.category.toLowerCase().includes(search)
    );

  }

  // Delete Pet From MongoDB
  deletePet(id: string): void {

    if (confirm('Are you sure you want to delete this pet?')) {

      this.apiService.deletePet(id).subscribe({

        next: (response: any) => {

          this.successMessage =
            response.message || 'Pet deleted successfully!';

          alert(this.successMessage);

          this.loadPets();

        },

        error: (error: any) => {

          this.errorMessage =
            error.error?.message || 'Pet could not be deleted!';

          alert(this.errorMessage);

          console.error('Delete Pet Error:', error);

        }

      });

    }

  }

}
