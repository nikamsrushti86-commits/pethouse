
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { finalize } from 'rxjs';

import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { ApiService } from '../../services/services';
import { GuestFooter } from '../guest-footer/guest-footer';

interface Testimonial {
  _id: string;
  userName: string;
  rating: number;
  message: string;
  createdAt: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    GuestNavbar,
    GuestFooter
  ],
  templateUrl: './testimonials.html',
  styleUrls: ['./testimonials.css']
})
export class Testimonials implements OnInit {

  testimonials: Testimonial[] = [];

  loading = false;

  errorMessage = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTestimonials();
  }

  // ================= SCROLL TO REVIEWS =================

  scrollToReviews(): void {

    const reviewsSection =
      document.getElementById('reviews');

    if (reviewsSection) {

      reviewsSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }

  // ================= LOAD TESTIMONIALS =================

  loadTestimonials(): void {

    this.loading = true;
    this.errorMessage = '';

    this.cdr.detectChanges();

    this.apiService.getFeedback()
      .pipe(
        finalize(() => {

          this.loading = false;

          this.cdr.detectChanges();

          console.log('Loading Completed');

        })
      )
      .subscribe({

        next: (response: any) => {

          console.log(
            'Feedback API Response:',
            response
          );

          // GET FEEDBACK LIST

          const feedbackList: any[] =
            Array.isArray(response)
              ? response
              : Array.isArray(response?.feedback)
                ? response.feedback
                : Array.isArray(response?.data)
                  ? response.data
                  : Array.isArray(response?.feedbacks)
                    ? response.feedbacks
                    : [];

          // MAP FEEDBACK DATA

          this.testimonials = feedbackList
            .map((item: any): Testimonial => ({

              _id: item._id || '',

              userName:
                item.userName ||
                item.name ||
                item.userId?.name ||
                'Pet House User',

              rating: Number(
                item.rating || item.stars || 5
              ),

              message:
                item.message ||
                item.feedback ||
                item.comment ||
                item.description ||
                '',

              createdAt: item.createdAt || ''

            }))
            .filter((item: Testimonial) =>
              item.message.trim() !== ''
            );

          console.log(
            'My Testimonials:',
            this.testimonials
          );

          this.cdr.detectChanges();

        },

        error: (error: any) => {

          console.error(
            'Feedback Loading Error:',
            error
          );

          this.testimonials = [];

          this.errorMessage =
            'Unable to load testimonials. Please try again.';

          this.cdr.detectChanges();

        }

      });

  }

}
