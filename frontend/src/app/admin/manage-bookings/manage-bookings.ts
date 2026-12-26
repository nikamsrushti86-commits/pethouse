
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface Booking {
  _id: string;
  ownerName?: string;
  name?: string;
  petName?: string;
  phone?: string;
  email?: string;
  service?: string;
  date?: string;
  time?: string;
  status?: string;
  bookingStatus?: string;
  type: string;
}

@Component({
  selector: 'app-manage-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-bookings.html',
  styleUrl: './manage-bookings.css'
})
export class ManageBookings implements OnInit {

  bookings: Booking[] = [];
  searchText = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.errorMessage = '';
    this.bookings = [];

    let completed = 0;

    const checkComplete = () => {
      completed++;
      if (completed === 2) {
        this.loading = false;
      }
    };

    this.apiService.getGroomings().subscribe({
      next: (response: any) => {
        const data = Array.isArray(response)
          ? response
          : response?.bookings || [];

        this.bookings.push(
          ...data.map((item: any) => ({
            ...item,
            type: 'Grooming'
          }))
        );

        checkComplete();
      },
      error: (error: any) => {
        console.error('Grooming Error:', error);
        checkComplete();
      }
    });

    this.apiService.getVeterinaryAppointments().subscribe({
      next: (response: any) => {
        const data = Array.isArray(response)
          ? response
          : response?.appointments || response?.bookings || [];

        this.bookings.push(
          ...data.map((item: any) => ({
            ...item,
            type: 'Veterinary'
          }))
        );

        checkComplete();
      },
      error: (error: any) => {
        console.error('Veterinary Error:', error);
        checkComplete();
      }
    });
  }

  // APPROVE / REJECT BOOKING
  updateStatus(booking: Booking, status: string): void {

    if (booking.type !== 'Grooming') {
      alert('Veterinary booking status API is not configured yet.');
      return;
    }

    this.apiService.updateGroomingStatus(
      booking._id,
      status
    ).subscribe({
      next: (response: any) => {
        booking.status = response.booking?.status || status;
        this.successMessage = `Booking ${status} Successfully!`;
        this.errorMessage = '';
        alert(this.successMessage);
      },
      error: (error: any) => {
        console.error('Status Update Error:', error);
        this.errorMessage =
          error.error?.error ||
          error.error?.message ||
          'Status update failed.';
        alert(this.errorMessage);
      }
    });
  }

  // DELETE BOOKING
  deleteBooking(booking: Booking): void {

    if (!confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    if (booking.type !== 'Grooming') {
      alert('Veterinary booking delete API is not configured yet.');
      return;
    }

    this.apiService.deleteGrooming(booking._id).subscribe({
      next: () => {
        this.bookings = this.bookings.filter(
          item => item._id !== booking._id
        );

        this.successMessage = 'Booking Deleted Successfully!';
        alert(this.successMessage);
      },
      error: (error: any) => {
        console.error('Delete Error:', error);
        this.errorMessage =
          error.error?.error ||
          error.error?.message ||
          'Delete failed.';
        alert(this.errorMessage);
      }
    });
  }

  get filteredBookings(): Booking[] {
    const search = this.searchText.toLowerCase().trim();

    return this.bookings.filter(booking =>
      booking.petName?.toLowerCase().includes(search) ||
      booking.ownerName?.toLowerCase().includes(search) ||
      booking.name?.toLowerCase().includes(search) ||
      booking.type.toLowerCase().includes(search)
    );
  }

  get totalBookings(): number {
    return this.bookings.length;
  }

  get groomingBookings(): number {
    return this.bookings.filter(b => b.type === 'Grooming').length;
  }

  get veterinaryBookings(): number {
    return this.bookings.filter(b => b.type === 'Veterinary').length;
  }
}
