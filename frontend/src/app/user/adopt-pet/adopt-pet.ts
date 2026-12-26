
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-adopt-pet',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,UserNavbar,UserFooter],
  templateUrl: './adopt-pet.html',
  styleUrl: './adopt-pet.css'
})
export class AdoptPet implements OnInit {

  petId = '';
  submitting = false;
  successMessage = '';
  errorMessage = '';

  adoption = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    petName: '',
    petCategory: '',
    experience: '',
    reason: ''
  };

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      this.petId = params.get('petId') || '';

      console.log('Adoption Page Pet ID:', this.petId);

      if (this.petId) {
        this.loadPetDetails();
      } else {
        this.errorMessage =
          'Please select a pet from Explore Pets page first.';
      }

    });

  }

  // LOAD PET DETAILS
  loadPetDetails(): void {

    this.apiService.getPetById(this.petId).subscribe({

      next: (response: any) => {

        console.log('Pet API Response:', response);

        const pet =
          response?.pet ||
          response?.data?.pet ||
          response?.data ||
          response;

        if (!pet || !(pet._id || pet.name || pet.petName)) {
          this.errorMessage = 'Pet details not found!';
          return;
        }

        this.adoption.petName =
          pet.name || pet.petName || '';

        this.adoption.petCategory =
          pet.category || pet.petCategory || pet.type || '';

        console.log('Pet Name:', this.adoption.petName);
        console.log('Pet Category:', this.adoption.petCategory);

        this.errorMessage = '';

      },

      error: (error: any) => {

        console.error('Pet Details API Error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to load pet details.';

      }

    });

  }

  // SUBMIT ADOPTION
  submitApplication(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (this.submitting) {
      return;
    }

    if (!this.petId) {
      this.errorMessage = 'Please select a pet first!';
      return;
    }

    // GET LOGGED-IN USER
    const storedUser = localStorage.getItem('user');

    if (!storedUser) {

      this.errorMessage = 'Please login first!';

      this.router.navigate(['/guest/login']);

      return;
    }

    let user: any;

    try {
      user = JSON.parse(storedUser);
    } catch (error) {

      this.errorMessage = 'Invalid user information. Please login again!';

      return;
    }

    const userId =
      user?._id ||
      user?.id ||
      user?.user?._id ||
      user?.user?.id;

    if (!userId) {

      this.errorMessage = 'User ID not found. Please login again!';

      return;
    }

    // VALIDATE FORM
    if (
      !this.adoption.fullName.trim() ||
      !this.adoption.email.trim() ||
      !this.adoption.phone.trim() ||
      !this.adoption.address.trim() ||
      !this.adoption.city.trim() ||
      !this.adoption.petName.trim() ||
      !this.adoption.petCategory ||
      !this.adoption.experience ||
      !this.adoption.reason.trim()
    ) {

      this.errorMessage = 'Please fill in all required fields!';

      return;
    }

    if (!/^[0-9]{10}$/.test(this.adoption.phone.trim())) {

      this.errorMessage = 'Enter valid 10 digit phone number!';

      return;
    }

    // ADOPTION DATA
    const adoptionData = {

      userId: userId,

      petId: this.petId,

      fullName: this.adoption.fullName.trim(),

      phone: this.adoption.phone.trim(),

      address:
        this.adoption.address.trim() +
        ', ' +
        this.adoption.city.trim(),

      reason: this.adoption.reason.trim()

    };

    console.log('Submitting Adoption Data:', adoptionData);

    this.submitting = true;

    this.apiService.createAdoption(adoptionData).subscribe({

      next: (response: any) => {

        console.log('Adoption Response:', response);

        this.submitting = false;

        this.successMessage =
          response.message ||
          'Adoption request submitted successfully! ❤️';

        // RESET ONLY FORM FIELDS
        this.adoption = {

          fullName: '',
          email: '',
          phone: '',
          address: '',
          city: '',
          petName: '',
          petCategory: '',
          experience: '',
          reason: ''

        };

        // LOAD SELECTED PET AGAIN
        this.loadPetDetails();

      },

      error: (error: any) => {

        console.error('Adoption Error:', error);

        this.submitting = false;

        this.errorMessage =
          error.error?.message ||
          error.error?.error ||
          'Adoption request failed! Please try again.';

      }

    });

  }

  // RESET FORM
  resetForm(): void {

    this.adoption = {

      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      petName: '',
      petCategory: '',
      experience: '',
      reason: ''

    };

    this.successMessage = '';
    this.errorMessage = '';

    if (this.petId) {
      this.loadPetDetails();
    }

  }

}
