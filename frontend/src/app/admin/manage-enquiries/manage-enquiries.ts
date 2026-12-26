
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status?: string;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-enquiries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-enquiries.html',
  styleUrl: './manage-enquiries.css'
})
export class ManageEnquiries implements OnInit {

  enquiries: Enquiry[] = [];
  searchText = '';
  selectedEnquiry: Enquiry | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadEnquiries();
  }

  // LOAD ENQUIRIES
  loadEnquiries(): void {
    this.apiService.getEnquiries().subscribe({

      next: (response: any) => {
        this.enquiries = Array.isArray(response)
          ? response
          : response.enquiries || [];

        console.log('Enquiries Loaded:', this.enquiries);
      },

      error: (error: any) => {
        console.error('Enquiries Loading Error:', error);
      }

    });
  }

  // SEARCH ENQUIRIES
  get filteredEnquiries(): Enquiry[] {

    const search = this.searchText.toLowerCase().trim();

    return this.enquiries.filter(enquiry =>
      enquiry.name?.toLowerCase().includes(search) ||
      enquiry.email?.toLowerCase().includes(search) ||
      enquiry.subject?.toLowerCase().includes(search)
    );
  }

  // TOTAL ENQUIRIES
  get totalEnquiries(): number {
    return this.enquiries.length;
  }

  // PENDING ENQUIRIES
  get pendingEnquiries(): number {
    return this.enquiries.filter(
      enquiry => (enquiry.status || 'Pending') === 'Pending'
    ).length;
  }


  // UPDATE ENQUIRY STATUS
  updateStatus(enquiry: Enquiry, newStatus: string): void {
    if ((enquiry.status || 'Pending') === newStatus) return;

    this.apiService.updateEnquiryStatus(enquiry._id, newStatus).subscribe({
      next: (response: any) => {
        enquiry.status = newStatus;
        alert(response.message || 'Enquiry status updated successfully! ??');
        this.loadEnquiries();
      },
      error: (error: any) => {
        console.error('Status Update Error:', error);
        alert(error.error?.message || 'Unable to update enquiry status!');
        this.loadEnquiries();
      }
    });
  }

  // VIEW ENQUIRY
  viewEnquiry(enquiry: Enquiry): void {
    this.selectedEnquiry = enquiry;
  }

  // CLOSE ENQUIRY
  closeEnquiry(): void {
    this.selectedEnquiry = null;
  }

  // DELETE ENQUIRY
  deleteEnquiry(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this enquiry?'
    );

    if (!confirmDelete) {
      return;
    }

    this.apiService.deleteEnquiry(id).subscribe({

      next: () => {
        alert('Enquiry deleted successfully!');
        this.closeEnquiry();
        this.loadEnquiries();
      },

      error: (error: any) => {
        console.error('Delete Enquiry Error:', error);
        alert(error.error?.message || 'Unable to delete enquiry.');
      }

    });
  }

}

