
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterModule
} from '@angular/router';

import { ApiService } from '../../services/services';

@Component({
  selector: 'app-edit-pet',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './edit-pet.html',
  styleUrl: './edit-pet.css'
})
export class EditPet implements OnInit {

  petId = '';

  loading = false;
  updating = false;

  successMessage = '';
  errorMessage = '';

  pet: any = {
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
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.petId = this.route.snapshot.paramMap.get('id') || '';

    if (this.petId) {
      this.loadPet();
    } else {
      this.errorMessage = 'Pet ID not found!';
    }

  }

  // LOAD PET DETAILS
  loadPet(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getPetById(this.petId).subscribe({

      next: (response: any) => {

        console.log('Pet API Response:', response);

        const petData = response.pet || response.data || response;

        this.pet = {
          name: petData.name || '',
          category: petData.category || '',
          breed: petData.breed || '',
          age: petData.age || '',
          gender: petData.gender || '',
          description: petData.description || '',
          image: petData.image || '',
          location: petData.location || '',
          adoptionStatus: petData.adoptionStatus || 'Available'
        };

        this.loading = false;

        console.log('Pet Details Loaded:', this.pet);

        this.cdr.detectChanges();

      },

      error: (error: any) => {

        console.error('Load Pet Error:', error);

        this.loading = false;
        this.errorMessage = 'Unable to load pet details!';

        this.cdr.detectChanges();

      }

    });

  }

  // UPDATE PET
  updatePet(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (
      !this.pet.name.trim() ||
      !this.pet.category ||
      !this.pet.breed.trim() ||
      !this.pet.age.toString().trim() ||
      !this.pet.gender ||
      !this.pet.description.trim() ||
      !this.pet.location.trim()
    ) {

      this.errorMessage = 'Please fill all required fields!';
      return;

    }

    this.updating = true;

    this.apiService.updatePet(this.petId, this.pet).subscribe({

      next: (response: any) => {

        this.updating = false;

        this.successMessage =
          response.message || 'Pet Updated Successfully! 🐾';

        this.cdr.detectChanges();

        alert(this.successMessage);

        this.router.navigate(['/admin/manage-pets']);

      },

      error: (error: any) => {

        console.error('Update Pet Error:', error);

        this.updating = false;

        this.errorMessage =
          error.error?.message || 'Pet could not be updated!';

        this.cdr.detectChanges();

      }

    });

  }

}
