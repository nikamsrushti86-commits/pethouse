import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../../services/services';

@Component({
  selector: 'app-add-pet',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './add-pet.html',
  styleUrl: './add-pet.css'
})
export class AddPet {

  successMessage = '';
  errorMessage = '';
  loading = false;

  // Pet Model Fields
  pet = {
    name: '',
    category: '',
    breed: '',
    age: '',
    gender: '',
    description: '',
    image: '',
    location: '',
    adoptionStatus: 'Available'
  };

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  // Add Pet Function
  addPet(): void {

    this.successMessage = '';
    this.errorMessage = '';

    // Validation
    if (
      !this.pet.name.trim() ||
      !this.pet.category ||
      !this.pet.breed.trim() ||
      !this.pet.age.trim() ||
      !this.pet.gender ||
      !this.pet.description.trim() ||
      !this.pet.location.trim()
    ) {
      this.errorMessage = 'Please fill all required fields!';
      return;
    }

    this.loading = true;

    // Send Pet Data to Backend
    this.apiService.addPet(this.pet).subscribe({

      next: (response: any) => {

        this.loading = false;

        this.successMessage =
          response.message || 'Pet Added Successfully! 🐾';

        alert(this.successMessage);

        // Reset Form
        this.pet = {
          name: '',
          category: '',
          breed: '',
          age: '',
          gender: '',
          description: '',
          image: '',
          location: '',
          adoptionStatus: 'Available'
        };

        // Navigate to Manage Pets
        this.router.navigate(['/admin/manage-pets']);

      },

      error: (error: any) => {

        this.loading = false;

        this.errorMessage =
          error.error?.message || 'Pet could not be added!';

        alert(this.errorMessage);

        console.error('Add Pet Error:', error);

      }

    });

  }

}