
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { ApiService } from '../../services/services';
import { GuestFooter } from '../guest-footer/guest-footer';

interface AdoptedPet {
  _id: string;
  name: string;
  category: string;
  breed: string;
  age: string;
  description: string;
  image: string;
  location: string;
  adoptionStatus: string;
}

interface AdoptionStory {
  _id: string;
  fullName: string;
  status: string;
  createdAt: string;
  petId: AdoptedPet;
}

@Component({
  selector: 'app-success-stories',
  standalone: true,
  imports: [CommonModule, RouterModule, GuestNavbar,GuestFooter],
  templateUrl: './success-stories.html',
  styleUrls: ['./success-stories.css']
})
export class SuccessStories implements OnInit {

  stories: AdoptionStory[] = [];

  totalAdopted = 0;
  totalFamilies = 0;

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSuccessStories();
  }

  // ================= LOAD SUCCESS STORIES =================

  loadSuccessStories(): void {

    this.apiService.getAllAdoptions().subscribe({

      next: (response: any) => {

        const requests = Array.isArray(response)
          ? response
          : response?.requests || response?.data || [];

        this.stories = requests
          .filter((adoption: any) =>
            adoption?.status === 'Approved' &&
            adoption?.petId &&
            typeof adoption.petId === 'object' &&
            adoption.petId.name
          )
          .map((adoption: any) => ({
            _id: adoption._id,
            fullName: adoption.fullName || 'Happy Pet Owner',
            status: adoption.status,
            createdAt: adoption.createdAt,
            petId: adoption.petId
          }));

        this.totalAdopted = this.stories.length;

        const uniqueFamilies = new Set(
          this.stories.map(story =>
            story.fullName.trim().toLowerCase()
          )
        );

        this.totalFamilies = uniqueFamilies.size;

        console.log('Stories Count:', this.stories.length);
        console.log('Stories Data:', this.stories);

        // Explicitly update Angular UI
        this.cdr.detectChanges();

      },

      error: (error: any) => {

        console.error('Error loading Success Stories:', error);

        this.stories = [];
        this.totalAdopted = 0;
        this.totalFamilies = 0;

        this.cdr.detectChanges();

      }

    });

  }

  // ================= PET EMOJI =================

  getPetEmoji(category: string): string {

    switch (category?.toLowerCase()) {

      case 'dog':
        return '🐶';

      case 'cat':
        return '🐱';

      case 'rabbit':
        return '🐰';

      case 'bird':
        return '🐦';

      default:
        return '🐾';

    }

  }

}
