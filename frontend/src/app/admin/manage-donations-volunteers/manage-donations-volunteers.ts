
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface Donation {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  amount: number;
  paymentMethod?: string;
  message?: string;
  createdAt?: string;
}

interface Volunteer {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  interest?: string;
  message?: string;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-donations-volunteers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-donations-volunteers.html',
  styleUrl: './manage-donations-volunteers.css'
})
export class ManageDonationsVolunteers implements OnInit {

  donations: Donation[] = [];
  volunteers: Volunteer[] = [];

  searchText = '';
  activeTab = 'donations';

  selectedDonation: Donation | null = null;
  selectedVolunteer: Volunteer | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadDonations();
    this.loadVolunteers();
  }

  // LOAD DONATIONS
  loadDonations(): void {
    this.apiService.getDonations().subscribe({

      next: (response: any) => {
        this.donations = Array.isArray(response)
          ? response
          : response.donations || [];

        console.log('Donations Loaded:', this.donations);
      },

      error: (error: any) => {
        console.error('Donations Loading Error:', error);
      }

    });
  }

  // LOAD VOLUNTEERS
  loadVolunteers(): void {
    this.apiService.getVolunteers().subscribe({

      next: (response: any) => {
        this.volunteers = Array.isArray(response)
          ? response
          : response.volunteers || [];

        console.log('Volunteers Loaded:', this.volunteers);
      },

      error: (error: any) => {
        console.error('Volunteers Loading Error:', error);
      }

    });
  }

  // TOTAL DONATIONS
  get totalDonations(): number {
    return this.donations.reduce(
      (total, donation) => total + Number(donation.amount || 0), 0
    );
  }

  // TOTAL VOLUNTEERS
  get totalVolunteers(): number {
    return this.volunteers.length;
  }

  // SEARCH DONATIONS
  get filteredDonations(): Donation[] {
    const search = this.searchText.toLowerCase().trim();

    return this.donations.filter(donation =>
      donation.name?.toLowerCase().includes(search) ||
      donation.email?.toLowerCase().includes(search)
    );
  }

  // SEARCH VOLUNTEERS
  get filteredVolunteers(): Volunteer[] {
    const search = this.searchText.toLowerCase().trim();

    return this.volunteers.filter(volunteer =>
      volunteer.name?.toLowerCase().includes(search) ||
      volunteer.email?.toLowerCase().includes(search)
    );
  }

  // VIEW DONATION
  viewDonation(donation: Donation): void {
    this.selectedDonation = donation;
  }

  closeDonation(): void {
    this.selectedDonation = null;
  }

  // VIEW VOLUNTEER
  viewVolunteer(volunteer: Volunteer): void {
    this.selectedVolunteer = volunteer;
  }

  closeVolunteer(): void {
    this.selectedVolunteer = null;
  }

  // DELETE DONATION
  deleteDonation(id: string): void {
    if (!confirm('Are you sure you want to delete this donation?')) {
      return;
    }

    this.apiService.deleteDonation(id).subscribe({

      next: () => {
        alert('Donation deleted successfully!');
        this.closeDonation();
        this.loadDonations();
      },

      error: (error: any) => {
        console.error('Delete Donation Error:', error);
        alert(error.error?.message || 'Unable to delete donation.');
      }

    });
  }

  // DELETE VOLUNTEER
  deleteVolunteer(id: string): void {
    if (!confirm('Are you sure you want to delete this volunteer?')) {
      return;
    }

    this.apiService.deleteVolunteer(id).subscribe({

      next: () => {
        alert('Volunteer deleted successfully!');
        this.closeVolunteer();
        this.loadVolunteers();
      },

      error: (error: any) => {
        console.error('Delete Volunteer Error:', error);
        alert(error.error?.message || 'Unable to delete volunteer.');
      }

    });
  }

}
