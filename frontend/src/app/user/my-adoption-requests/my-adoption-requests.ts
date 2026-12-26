
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { finalize } from 'rxjs';

import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

interface AdoptionRequest {
  _id: string;
  petId: any;
  userId: any;
  fullName: string;
  phone: string;
  address: string;
  reason: string;
  status: string;
  createdAt: string;
}

@Component({
  selector: 'app-my-adoption-requests',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    UserNavbar,UserFooter
  ],
  templateUrl: './my-adoption-requests.html',
  styleUrl: './my-adoption-requests.css'
})
export class MyAdoptionRequests implements OnInit {

  requests: AdoptionRequest[] = [];

  selectedRequest: AdoptionRequest | null = null;

  loading = false;

  errorMessage = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMyRequests();
  }

  // ================= LOAD MY ADOPTION REQUESTS =================

  loadMyRequests(): void {

    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      this.errorMessage = 'Please login first!';
      this.loading = false;
      return;
    }

    let user: any;

    try {
      user = JSON.parse(storedUser);
    } catch (error) {
      console.error('User JSON Parsing Error:', error);

      this.errorMessage =
        'Invalid user data. Please login again.';

      this.loading = false;
      return;
    }

    const userId =
      user.id ||
      user._id ||
      user.user?._id;

    console.log('Logged In User:', user);
    console.log('User ID:', userId);

    if (!userId) {
      this.errorMessage =
        'User ID not found. Please login again.';

      this.loading = false;
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.cdr.detectChanges();

    this.apiService.getMyAdoptions(userId)
      .pipe(
        finalize(() => {

          this.loading = false;

          this.cdr.detectChanges();

          console.log('Adoption Requests Loading Completed');

        })
      )
      .subscribe({

        next: (response: any) => {

          console.log(
            'Complete Adoption API Response:',
            response
          );

          // GET REQUEST LIST
          let requestList: any[] = [];

          if (Array.isArray(response)) {

            requestList = response;

          } else if (Array.isArray(response?.requests)) {

            requestList = response.requests;

          } else if (Array.isArray(response?.data)) {

            requestList = response.data;

          } else if (Array.isArray(response?.data?.requests)) {

            requestList = response.data.requests;

          } else if (Array.isArray(response?.adoptions)) {

            requestList = response.adoptions;

          }

          console.log(
            'Received Adoption Requests:',
            requestList
          );

          // MAP REQUEST DATA
          this.requests = requestList.map(
            (item: any): AdoptionRequest => ({

              _id: item._id || '',

              petId:
                item.petId ||
                item.pet ||
                null,

              userId:
                item.userId ||
                item.user ||
                userId,

              fullName:
                item.fullName ||
                item.name ||
                item.userId?.name ||
                item.user?.name ||
                '',

              phone:
                item.phone ||
                item.userId?.phone ||
                item.user?.phone ||
                '',

              address:
                item.address ||
                item.userId?.address ||
                item.user?.address ||
                '',

              reason:
                item.reason ||
                item.message ||
                '',

              status:
                item.status ||
                'Pending',

              createdAt:
                item.createdAt ||
                item.applicationDate ||
                ''

            })
          );

          console.log(
            'Final Adoption Requests:',
            this.requests
          );

          this.cdr.detectChanges();

        },

        error: (error: any) => {

          console.error(
            'My Adoption Requests Error:',
            error
          );

          this.requests = [];

          this.errorMessage =
            error.error?.message ||
            'Unable to load adoption requests. Please try again.';

          this.cdr.detectChanges();

        }

      });

  }

  // ================= STATISTICS =================

  get totalRequests(): number {
    return this.requests.length;
  }

  get pendingRequests(): number {
    return this.requests.filter(
      request =>
        request.status?.toLowerCase() === 'pending'
    ).length;
  }

  get approvedRequests(): number {
    return this.requests.filter(
      request =>
        request.status?.toLowerCase() === 'approved'
    ).length;
  }

  get rejectedRequests(): number {
    return this.requests.filter(
      request =>
        request.status?.toLowerCase() === 'rejected'
    ).length;
  }

  // ================= VIEW DETAILS =================

  viewDetails(request: AdoptionRequest): void {

    this.selectedRequest = request;

    this.cdr.detectChanges();

  }

  // ================= CLOSE DETAILS =================

  closeDetails(): void {

    this.selectedRequest = null;

    this.cdr.detectChanges();

  }

}
