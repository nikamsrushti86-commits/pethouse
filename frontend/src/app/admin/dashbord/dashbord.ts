
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/services';
import { finalize, forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-dashbord',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashbord.html',
  styleUrl: './dashbord.css'
})
export class Dashbord implements OnInit {

  adminName = 'Admin';

  totalPets = 0;
  totalUsers = 0;
  adoptionRequests = 0;
  totalBookings = 0;
  totalLostFound = 0;

  groomingBookings = 0;
  veterinaryBookings = 0;

  loading = false;
  dashboardLoaded = false;

  reportType = '';
  reportData: any[] = [];
  reportLoading = false;
  reportError = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (!this.dashboardLoaded) {
      this.loadDashboardData();
    }
  }

  // ================= DASHBOARD DATA =================

  loadDashboardData(): void {

    if (this.loading) {
      return;
    }

    this.loading = true;

    forkJoin({

      pets: this.apiService.getPets().pipe(
        catchError(error => {
          console.error('Pets Loading Error:', error);
          return of({ pets: [] });
        })
      ),

      users: this.apiService.getUsers().pipe(
        catchError(error => {
          console.error('Users Loading Error:', error);
          return of({ users: [] });
        })
      ),

      adoptions: this.apiService.getAllAdoptions().pipe(
        catchError(error => {
          console.error('Adoption Loading Error:', error);
          return of({ requests: [] });
        })
      ),

      grooming: this.apiService.getGroomings().pipe(
        catchError(error => {
          console.error('Grooming Loading Error:', error);
          return of({ bookings: [] });
        })
      ),

      veterinary: this.apiService.getVeterinaryAppointments().pipe(
        catchError(error => {
          console.error('Veterinary Loading Error:', error);
          return of({ appointments: [] });
        })
      ),

      lostFound: this.apiService.getLostFound().pipe(
        catchError(error => {
          console.error('Lost & Found Loading Error:', error);
          return of([]);
        })
      )

    })
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({

      next: (res: any) => {

        console.log('DASHBOARD API RESPONSE:', res);

        // TOTAL PETS
        this.totalPets = this.getArrayCount(res.pets, ['pets']);

        // TOTAL USERS
        this.totalUsers = this.getArrayCount(res.users, ['users']);

        // ADOPTION REQUESTS
        this.adoptionRequests = this.getArrayCount(res.adoptions, ['requests']);

        // GROOMING BOOKINGS
        this.groomingBookings = this.getArrayCount(res.grooming, ['bookings']);

        // VETERINARY BOOKINGS
        this.veterinaryBookings = this.getArrayCount(res.veterinary, ['appointments']);

        // TOTAL BOOKINGS
        this.totalBookings =
          this.groomingBookings + this.veterinaryBookings;

        // LOST AND FOUND
        this.totalLostFound = this.getArrayCount(res.lostFound, [
          'reports',
          'lostFound',
          'lostFoundPets'
        ]);

        // DATA LOADED
        this.dashboardLoaded = true;

        console.log('TOTAL PETS:', this.totalPets);
        console.log('TOTAL USERS:', this.totalUsers);
        console.log('ADOPTION REQUESTS:', this.adoptionRequests);
        console.log('GROOMING BOOKINGS:', this.groomingBookings);
        console.log('VETERINARY BOOKINGS:', this.veterinaryBookings);
        console.log('TOTAL BOOKINGS:', this.totalBookings);
        console.log('LOST & FOUND:', this.totalLostFound);

        // FORCE ANGULAR UI UPDATE
        this.cdr.detectChanges();

      },

      error: (error) => {
        console.error('Dashboard Error:', error);
        this.cdr.detectChanges();
      }

    });
  }

  // ================= ARRAY COUNT =================

  getArrayCount(res: any, keys: string[]): number {

    if (Array.isArray(res)) {
      return res.length;
    }

    if (!res || typeof res !== 'object') {
      return 0;
    }

    for (const key of keys) {
      if (Array.isArray(res[key])) {
        return res[key].length;
      }
    }

    if (Array.isArray(res.data)) {
      return res.data.length;
    }

    if (res.data && typeof res.data === 'object') {

      for (const key of keys) {
        if (Array.isArray(res.data[key])) {
          return res.data[key].length;
        }
      }
    }

    if (typeof res.count === 'number') {
      return res.count;
    }

    if (typeof res.total === 'number') {
      return res.total;
    }

    return 0;
  }

  // ================= ADOPTION REPORT =================

  showAdoptionReport(): void {

    this.reportType = 'adoption';
    this.reportData = [];
    this.reportError = '';
    this.reportLoading = true;

    this.apiService.getAllAdoptions()
      .pipe(
        finalize(() => {
          this.reportLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: (res: any) => {

          this.reportData = Array.isArray(res?.requests)
            ? res.requests
            : Array.isArray(res?.adoptions)
              ? res.adoptions
              : Array.isArray(res?.data)
                ? res.data
                : [];

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error('Adoption Report Error:', error);

          this.reportError = 'Unable to load Adoption Report.';

          this.cdr.detectChanges();

        }

      });
  }

  // ================= BOOKING REPORT =================

  showBookingReport(): void {

    this.reportType = 'booking';
    this.reportData = [];
    this.reportError = '';
    this.reportLoading = true;

    forkJoin({

      grooming: this.apiService.getGroomings().pipe(
        catchError(() => of({ bookings: [] }))
      ),

      veterinary: this.apiService.getVeterinaryAppointments().pipe(
        catchError(() => of({ appointments: [] }))
      )

    })
    .pipe(
      finalize(() => {
        this.reportLoading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({

      next: (res: any) => {

        const grooming = Array.isArray(res.grooming?.bookings)
          ? res.grooming.bookings.map((item: any) => ({
              ...item,
              bookingCategory: 'Grooming'
            }))
          : [];

        const veterinary = Array.isArray(res.veterinary?.appointments)
          ? res.veterinary.appointments.map((item: any) => ({
              ...item,
              bookingCategory: 'Veterinary'
            }))
          : [];

        this.reportData = [...grooming, ...veterinary];

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Booking Report Error:', error);

        this.reportError = 'Unable to load Booking Report.';

        this.cdr.detectChanges();

      }

    });
  }

  // ================= LOST AND FOUND REPORT =================

  showLostFoundReport(): void {

    this.reportType = 'lostfound';
    this.reportData = [];
    this.reportError = '';
    this.reportLoading = true;

    this.apiService.getLostFound()
      .pipe(
        finalize(() => {
          this.reportLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: (res: any) => {

          this.reportData = this.getReportArray(
            res,
            ['reports', 'lostFound', 'lostFoundPets']
          );

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error('Lost & Found Report Error:', error);

          this.reportError = 'Unable to load Lost & Found Report.';

          this.cdr.detectChanges();

        }

      });
  }

  // ================= GET REPORT ARRAY =================

  getReportArray(res: any, keys: string[]): any[] {

    if (Array.isArray(res)) {
      return res;
    }

    if (!res || typeof res !== 'object') {
      return [];
    }

    for (const key of keys) {
      if (Array.isArray(res[key])) {
        return res[key];
      }
    }

    if (Array.isArray(res.data)) {
      return res.data;
    }

    return [];
  }

  // ================= CLOSE REPORT =================

  closeReport(): void {

    this.reportType = '';
    this.reportData = [];
    this.reportError = '';

    this.cdr.detectChanges();

  }

}
