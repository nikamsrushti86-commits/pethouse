
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/services';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { GuestFooter } from '../guest-footer/guest-footer';

interface LostFoundPet {
  id: string;
  name: string;
  category: string;
  status: string;
  breed: string;
  location: string;
  date: string;
  description: string;
  image: string;
  contact: string;
  reportStatus: string;
}

@Component({
  selector: 'app-lost-found-pets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GuestNavbar,
    GuestFooter
  ],
  templateUrl: './lost-found-pets.html',
  styleUrl: './lost-found-pets.css'
})
export class LostFoundPets implements OnInit {

  constructor(private apiService: ApiService) {}

  selectedCategory: string = 'All';
  searchText: string = '';
  selectedStatus: string = 'All';

  showForm: boolean = false;
  formType: string = 'Lost';

  loading: boolean = false;
  errorMessage: string = '';

  categories: string[] = [
    'All', 'Dog', 'Cat', 'Rabbit', 'Bird'
  ];

  pets: LostFoundPet[] = [];

  // FORM DATA

  petName: string = '';
  petCategory: string = 'Dog';
  petBreed: string = '';
  petLocation: string = '';
  petDate: string = '';
  petDescription: string = '';
  petImage: string = '';
  petContact: string = '';

  // LOAD ACTIVE REPORTS FROM MONGODB

  ngOnInit(): void {
    this.loadLostFoundPets();
  }

  loadLostFoundPets(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getLostFound().subscribe({

      next: (response: any) => {

        let reports: any[] = [];

        if (Array.isArray(response)) {
          reports = response;
        }
        else if (Array.isArray(response?.reports)) {
          reports = response.reports;
        }
        else if (Array.isArray(response?.data)) {
          reports = response.data;
        }

        // ONLY ACTIVE REPORTS

        this.pets = reports
          .filter((item: any) =>
            (item.reportStatus || 'Active') === 'Active'
          )
          .map((item: any) => this.mapReport(item));

        this.loading = false;
      },

      error: (error: any) => {

        console.error('Lost & Found Loading Error:', error);

        this.pets = [];
        this.loading = false;

        this.errorMessage =
          'Unable to load Lost & Found pets. Please try again.';
      }

    });
  }

  // MAP BACKEND DATA

  mapReport(item: any): LostFoundPet {

    return {
      id: item._id || '',

      name: item.petName || '',

      category: item.petType || '',

      status: item.status || 'Lost',

      breed: item.breed || '',

      location: item.location || '',

      date: item.createdAt
        ? new Date(item.createdAt).toISOString().split('T')[0]
        : item.date || '',

      description: item.description || '',

      image: item.image || '',

      contact: item.phone || '',

      reportStatus: item.reportStatus || 'Active'
    };
  }

  // SCROLL TO PET REPORTS SECTION

  scrollToReports(): void {

    const reportsSection = document.getElementById('pet-reports');

    if (reportsSection) {

      reportsSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }

  // FILTER PETS

  get filteredPets(): LostFoundPet[] {

    return this.pets.filter(pet => {

      const matchesCategory =
        this.selectedCategory === 'All' ||
        pet.category === this.selectedCategory;

      const matchesStatus =
        this.selectedStatus === 'All' ||
        pet.status === this.selectedStatus;

      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        pet.name.toLowerCase().includes(search) ||
        pet.breed.toLowerCase().includes(search) ||
        pet.location.toLowerCase().includes(search);

      return matchesCategory &&
        matchesStatus &&
        matchesSearch;
    });
  }

  // COUNTS

  get lostCount(): number {

    return this.pets.filter(
      pet => pet.status === 'Lost'
    ).length;
  }

  get foundCount(): number {

    return this.pets.filter(
      pet => pet.status === 'Found'
    ).length;
  }

  // FILTER METHODS

  filterCategory(category: string): void {
    this.selectedCategory = category;
  }

  filterStatus(status: string): void {
    this.selectedStatus = status;
  }

  // OPEN REPORT FORM

  openReportForm(type: string): void {

    this.formType = type;
    this.showForm = true;

    this.petName = '';
    this.petCategory = 'Dog';
    this.petBreed = '';
    this.petLocation = '';
    this.petDate = '';
    this.petDescription = '';
    this.petImage = '';
    this.petContact = '';
  }

  // CLOSE FORM

  closeReportForm(): void {
    this.showForm = false;
  }

  // SUBMIT REPORT

  submitReport(): void {

    if (
      !this.petName.trim() ||
      !this.petBreed.trim() ||
      !this.petLocation.trim() ||
      !this.petDate ||
      !this.petDescription.trim() ||
      !this.petContact.trim()
    ) {

      alert('Please fill all required fields!');
      return;
    }

    if (!/^[0-9]{10}$/.test(this.petContact)) {

      alert('Please enter a valid 10 digit mobile number.');
      return;
    }

    // GET LOGGED-IN USER

    const userData = localStorage.getItem('user');

    if (!userData) {

      alert('Please login first to submit a pet report.');
      return;
    }

    let user: any;

    try {
      user = JSON.parse(userData);
    }
    catch {

      alert('Invalid login information. Please login again.');
      return;
    }

    const userId = user?.id || user?._id;

    if (!userId) {

      alert('User ID not found. Please login again.');
      return;
    }

    // BACKEND DATA

    const reportData = {

      userId: userId,

      petName: this.petName.trim(),

      petType: this.petCategory,

      breed: this.petBreed.trim(),

      status: this.formType,

      description: this.petDescription.trim(),

      location: this.petLocation.trim(),

      contactName: user.name || 'Pet Owner',

      phone: this.petContact.trim(),

      image: this.petImage.trim(),

      reportStatus: 'Active',

      date: this.petDate
    };

    // SAVE TO MONGODB

    this.apiService.createLostFound(reportData).subscribe({

      next: (response: any) => {

        const savedReport = response?.report;

        if (!savedReport?._id) {

          alert(
            'Report saved, but the server response is invalid. Please reload the page.'
          );

          this.loadLostFoundPets();
          this.closeReportForm();

          return;
        }

        // ADD NEW REPORT IMMEDIATELY WITHOUT REFRESH

        const newPet = this.mapReport(savedReport);

        this.pets.unshift(newPet);

        alert(
          `${this.formType} pet report submitted successfully! ❤️`
        );

        this.closeReportForm();
      },

      error: (error: any) => {

        console.error(
          'Lost & Found Submission Error:',
          error
        );

        alert(
          error.error?.message ||
          'Unable to submit report. Please try again.'
        );
      }

    });
  }

  // CONTACT OWNER

  contactOwner(pet: LostFoundPet): void {

    alert(
      `Pet Name: ${pet.name}\n` +
      `Status: ${pet.status}\n` +
      `Location: ${pet.location}\n` +
      `Contact: ${pet.contact}`
    );
  }

}
