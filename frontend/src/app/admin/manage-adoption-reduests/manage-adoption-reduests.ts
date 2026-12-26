
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface AdoptionRequest {
  _id: string;
  userId: any;
  petId: any;
  fullName: string;
  phone: string;
  address: string;
  reason: string;
  status: string;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-adoption-reduests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-adoption-reduests.html',
  styleUrl: './manage-adoption-reduests.css'
})

export class ManageAdoptionReduests implements OnInit {

  adoptionRequests: AdoptionRequest[] = [];

  searchText = '';
  selectedRequest: AdoptionRequest | null = null;

  loading = false;
  errorMessage = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAdoptionRequests();
  }

  // LOAD ALL ADOPTION REQUESTS
  loadAdoptionRequests(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getAllAdoptions().subscribe({

      next: (res: any) => {

        console.log('Complete Adoption Response:', res);

        if (res && Array.isArray(res.requests)) {
          this.adoptionRequests = res.requests;
        } else {
          this.adoptionRequests = [];
        }

        console.log('Total Requests:', this.adoptionRequests.length);
        console.log('Adoption Data:', this.adoptionRequests);

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (error: any) => {

        console.error('Adoption API Error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to load adoption requests.';

        this.adoptionRequests = [];
        this.loading = false;

        this.cdr.detectChanges();

      }

    });
  }

  // SEARCH ADOPTION REQUESTS
  get filteredRequests(): AdoptionRequest[] {

    const search = this.searchText.toLowerCase().trim();

    return this.adoptionRequests.filter(request =>

      (request.fullName || '').toLowerCase().includes(search) ||

      (request.phone || '').toLowerCase().includes(search) ||

      this.getPetName(request).toLowerCase().includes(search) ||

      (request.status || '').toLowerCase().includes(search)

    );
  }

  // GET PET NAME
  getPetName(request: AdoptionRequest): string {

    return request.petId?.name ||
           request.petId?.petName ||
           'Pet details unavailable';

  }

  // GET PET BREED
  getPetBreed(request: AdoptionRequest): string {

    return request.petId?.breed || 'Not available';

  }

  // UPDATE REQUEST STATUS
  updateStatus(request: AdoptionRequest, status: string): void {

    if (!confirm(`Are you sure you want to ${status} this request?`)) {
      return;
    }

    this.apiService.updateAdoptionStatus(request._id, status).subscribe({

      next: () => {

        request.status = status;

        console.log('Updated Adoption Status:', status);

        this.selectedRequest = null;

        this.cdr.detectChanges();

        alert(`Request ${status} successfully!`);

      },

      error: (error: any) => {

        console.error('Status Update Error:', error);

        alert(
          error.error?.message || 'Status update failed!'
        );

      }

    });

  }

  // VIEW REQUEST DETAILS
  viewRequest(request: AdoptionRequest): void {

    this.selectedRequest = request;

  }

  // CLOSE REQUEST POPUP
  closeRequest(): void {

    this.selectedRequest = null;

  }

  // PENDING COUNT
  get pendingCount(): number {

    return this.adoptionRequests.filter(
      r => r.status?.toLowerCase() === 'pending'
    ).length;

  }

  // APPROVED COUNT
  get approvedCount(): number {

    return this.adoptionRequests.filter(
      r => r.status?.toLowerCase() === 'approved'
    ).length;

  }

  // REJECTED COUNT
  get rejectedCount(): number {

    return this.adoptionRequests.filter(
      r => r.status?.toLowerCase() === 'rejected'
    ).length;

  }

  // TOTAL REQUESTS
  get totalRequests(): number {

    return this.adoptionRequests.length;

  }

}
