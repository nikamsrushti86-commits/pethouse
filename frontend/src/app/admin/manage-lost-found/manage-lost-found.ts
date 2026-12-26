
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface LostFound {
  _id: string;
  petName: string;
  petType?: string;
  breed?: string;
  contactName: string;
  phone?: string;
  location?: string;
  description?: string;
  status?: string;
  image?: string;
  reportStatus?: string;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-lost-found',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-lost-found.html',
  styleUrl: './manage-lost-found.css'
})
export class ManageLostFound implements OnInit {

  reports: LostFound[] = [];
  searchText = '';
  selectedReport: LostFound | null = null;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  // LOAD REPORTS
  loadReports(): void {
    this.loading = true;
    this.errorMessage = '';

    console.log('Loading Lost & Found Reports...');

    this.apiService.getLostFound().subscribe({

      next: (response: any) => {
        console.log('API SUCCESS:', response);

        this.reports = Array.isArray(response)
          ? response
          : response?.reports || [];

        console.log('Reports Loaded:', this.reports);

        this.loading = false;
      },

      error: (error: any) => {
        console.error('API ERROR:', error);

        this.errorMessage =
          error.error?.message || 'Unable to load reports.';

        this.loading = false;
      }
    });
  }

  // SEARCH
  get filteredReports(): LostFound[] {
    const search = this.searchText.toLowerCase().trim();

    return this.reports.filter(report =>
      report.petName?.toLowerCase().includes(search) ||
      report.contactName?.toLowerCase().includes(search) ||
      report.location?.toLowerCase().includes(search) ||
      report.status?.toLowerCase().includes(search)
    );
  }

  // COUNTS
  get totalReports(): number {
    return this.reports.length;
  }

  get lostPets(): number {
    return this.reports.filter(
      report => report.status?.toLowerCase() === 'lost'
    ).length;
  }

  get foundPets(): number {
    return this.reports.filter(
      report => report.status?.toLowerCase() === 'found'
    ).length;
  }

  // VIEW DETAILS
  viewReport(report: LostFound): void {
    this.selectedReport = report;
  }

  closeReport(): void {
    this.selectedReport = null;
  }

  // UPDATE STATUS
  updateStatus(report: LostFound, status: string): void {

    if (report.status?.toLowerCase() === status.toLowerCase()) {
      return;
    }

    const confirmUpdate = confirm(
      `Are you sure you want to change status to ${status}?`
    );

    if (!confirmUpdate) return;

    this.apiService.updateLostFoundStatus(
      report._id,
      status
    ).subscribe({

      next: (response: any) => {
        this.successMessage =
          response.message || 'Status updated successfully!';

        this.loadReports();

        if (this.selectedReport?._id === report._id) {
          this.selectedReport = {
            ...this.selectedReport,
            status: status
          };
        }
      },

      error: (error: any) => {
        console.error('Status Update Error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to update status.';
      }
    });
  }

  // DELETE REPORT
  deleteReport(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this report?'
    );

    if (!confirmDelete) return;

    this.apiService.deleteLostFound(id).subscribe({

      next: (response: any) => {
        this.successMessage =
          response.message || 'Report deleted successfully!';

        this.closeReport();
        this.loadReports();
      },

      error: (error: any) => {
        console.error('Delete Error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to delete report.';
      }
    });
  }
}
