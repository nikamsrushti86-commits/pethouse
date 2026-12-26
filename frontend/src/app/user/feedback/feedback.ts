
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,UserNavbar,UserFooter],
  templateUrl: './feedback.html',
  styleUrl: './feedback.css'
})
export class Feedback {

  feedback = {
    name: '',
    email: '',
    category: '',
    rating: 0,
    message: ''
  };

  successMessage = '';
  errorMessage = '';
  isSubmitting = false;

  constructor(private apiService: ApiService) {}

  setRating(value: number) {
    this.feedback.rating = value;
  }

  submitFeedback(form: NgForm) {

    alert('NEW FEEDBACK CODE RUNNING');

    console.log('SUBMIT FUNCTION CALLED');

    this.successMessage = '';
    this.errorMessage = '';

    if (form.invalid || this.feedback.rating === 0) {
      console.log('Form is invalid');

      this.errorMessage =
        'Please fill all fields and select rating.';

      return;
    }

    const storedUser = localStorage.getItem('user');

    console.log('Stored User:', storedUser);

    if (!storedUser) {
      this.errorMessage =
        'Please login before submitting feedback.';

      return;
    }

    let user: any;

    try {
      user = JSON.parse(storedUser);
    } catch (error) {
      console.error('Invalid user data:', error);

      this.errorMessage =
        'User login information is invalid. Please login again.';

      return;
    }

    const userId = user._id || user.id || user.userId;

    console.log('User ID:', userId);

    if (!userId) {
      this.errorMessage =
        'User ID not found. Please login again.';

      return;
    }

    const feedbackData = {
      userId: userId,
      name: this.feedback.name,
      email: this.feedback.email,
      category: this.feedback.category,
      rating: this.feedback.rating,
      message: this.feedback.message
    };

    console.log('Sending Feedback Data:', feedbackData);

    this.isSubmitting = true;

    this.apiService.submitFeedback(feedbackData).subscribe({

      next: (response: any) => {

        console.log('Feedback Submitted:', response);

        alert('Feedback API SUCCESS');

        this.successMessage =
          'Thank you! Feedback submitted successfully ❤️';

        form.resetForm();

        this.feedback = {
          name: '',
          email: '',
          category: '',
          rating: 0,
          message: ''
        };

        this.isSubmitting = false;
      },

      error: (error: any) => {

        console.error('Feedback Submission Error:', error);

        alert('Feedback API ERROR - Check Console');

        this.errorMessage =
          error.error?.message ||
          'Feedback submission failed.';

        this.isSubmitting = false;
      }

    });
  }
}
