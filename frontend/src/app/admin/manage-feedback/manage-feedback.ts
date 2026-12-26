
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface Feedback {
  _id: string;
  userId?: any;
  name?: string;
  email?: string;
  subject?: string;
  category?: string;
  message?: string;
  rating?: number;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-feedback.html',
  styleUrl: './manage-feedback.css'
})
export class ManageFeedback implements OnInit {

  feedbacks: Feedback[] = [];
  searchText = '';
  selectedFeedback: Feedback | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadFeedback();
  }

  // ================= LOAD FEEDBACK =================

  loadFeedback(): void {
    this.apiService.getFeedback().subscribe({

      next: (response: any) => {

        // Backend returns response.feedback
        this.feedbacks = Array.isArray(response.feedback)
          ? response.feedback
          : [];

        console.log('Feedback Loaded:', this.feedbacks);
        console.log('Total Feedback:', this.feedbacks.length);

      },

      error: (error: any) => {
        console.error('Feedback Loading Error:', error);
      }

    });
  }

  // ================= SEARCH FEEDBACK =================

  get filteredFeedbacks(): Feedback[] {

    const search = this.searchText.toLowerCase().trim();

    return this.feedbacks.filter(feedback =>
      feedback.name?.toLowerCase().includes(search) ||
      feedback.email?.toLowerCase().includes(search) ||
      feedback.message?.toLowerCase().includes(search) ||
      feedback.category?.toLowerCase().includes(search)
    );
  }

  // ================= TOTAL FEEDBACK =================

  get totalFeedback(): number {
    return this.feedbacks.length;
  }

  // ================= VIEW FEEDBACK =================

  viewFeedback(feedback: Feedback): void {
    this.selectedFeedback = feedback;
  }

  // ================= CLOSE DETAILS =================

  closeFeedback(): void {
    this.selectedFeedback = null;
  }

  // ================= DELETE FEEDBACK =================

  deleteFeedback(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this feedback?'
    );

    if (!confirmDelete) {
      return;
    }

    this.apiService.deleteFeedback(id).subscribe({

      next: () => {
        alert('Feedback deleted successfully!');
        this.closeFeedback();
        this.loadFeedback();
      },

      error: (error: any) => {
        console.error('Delete Feedback Error:', error);
        alert(error.error?.message || 'Unable to delete feedback.');
      }

    });
  }
}
