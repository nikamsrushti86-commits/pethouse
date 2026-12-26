
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { GuestFooter } from '../guest-footer/guest-footer';

@Component({
  selector: 'app-pet-care-tips',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    GuestNavbar,GuestFooter
  ],
  templateUrl: './pet-care-tips.html',
  styleUrl: './pet-care-tips.css'
})
export class PetCareTips {

  // CATEGORIES
  categories: string[] = ['All', 'Dog', 'Cat', 'Rabbit', 'Bird'];

  selectedCategory: string = 'All';

  // PET CARE TIPS
  careTips: any[] = [

    // DOG CARE
    {
      title: 'Healthy Food for Dogs',
      category: 'Dog',
      image: '/dog-food.jpg',
      description: 'Provide your dog with healthy and nutritious food every day.',
      details: 'Give your dog balanced food, fresh water and avoid harmful human foods.',
      showDetails: false
    },
    {
      title: 'Dog Grooming Tips',
      category: 'Dog',
      image: '/dog-grooming.jpg',
      description: 'Brush your dog regularly to keep its coat clean and healthy.',
      details: 'Regular brushing, bathing and nail trimming help maintain your dog hygiene.',
      showDetails: false
    },
    {
      title: 'Dog Exercise',
      category: 'Dog',
      image: '/dog-exercise.jpg',
      description: 'Daily walks and exercise help your dog stay active.',
      details: 'Take your dog for walks and provide safe playtime every day.',
      showDetails: false
    },
    {
      title: 'Dog Health Care',
      category: 'Dog',
      image: '/dog-health.jpg',
      description: 'Keep your dog healthy with regular veterinary checkups.',
      details: 'Vaccinations and regular health checkups are important for your dog.',
      showDetails: false
    },

    // CAT CARE
    {
      title: 'Healthy Food for Cats',
      category: 'Cat',
      image: '/cat-food.jpg',
      description: 'Give your cat balanced food and fresh water.',
      details: 'Cats need protein-rich food and fresh drinking water.',
      showDetails: false
    },
    {
      title: 'Cat Grooming',
      category: 'Cat',
      image: '/cat-grooming.jpg',
      description: 'Brush your cat regularly to maintain a clean coat.',
      details: 'Regular brushing helps remove loose fur and prevent tangles.',
      showDetails: false
    },
    {
      title: 'Cat Hygiene',
      category: 'Cat',
      image: '/cat-hygiene.jpg',
      description: 'Keep your cat litter box clean.',
      details: 'Clean the litter box daily to maintain hygiene.',
      showDetails: false
    },
    {
      title: 'Cat Health Care',
      category: 'Cat',
      image: '/cat-health.jpg',
      description: 'Visit the veterinarian regularly.',
      details: 'Regular veterinary visits help identify health problems early.',
      showDetails: false
    },

    // RABBIT CARE
    {
      title: 'Rabbit Healthy Food',
      category: 'Rabbit',
      image: '/rabbit-food.jpg',
      description: 'Provide fresh hay, vegetables and clean water.',
      details: 'Hay should be the main part of a rabbit diet.',
      showDetails: false
    },
    {
      title: 'Rabbit Cage Cleaning',
      category: 'Rabbit',
      image: '/rabbit-cleaning.jpg',
      description: 'Keep the rabbit cage clean and comfortable.',
      details: 'Clean the enclosure regularly and provide a safe resting area.',
      showDetails: false
    },
    {
      title: 'Rabbit Exercise',
      category: 'Rabbit',
      image: '/rabbit-exercise.jpg',
      description: 'Allow your rabbit to move around safely.',
      details: 'Give your rabbit safe space for daily movement and play.',
      showDetails: false
    },
    {
      title: 'Rabbit Health Care',
      category: 'Rabbit',
      image: '/rabbit-health.jpg',
      description: 'Observe your rabbit for changes in behavior.',
      details: 'Contact a veterinarian if your rabbit stops eating or seems unwell.',
      showDetails: false
    },

    // BIRD CARE
    {
      title: 'Bird Healthy Food',
      category: 'Bird',
      image: '/bird-food.jpg',
      description: 'Provide seeds, fresh fruits and clean water.',
      details: 'Give your bird a species-appropriate balanced diet.',
      showDetails: false
    },
    {
      title: 'Bird Cage Cleaning',
      category: 'Bird',
      image: '/bird-cleaning.jpg',
      description: 'Clean the bird cage regularly.',
      details: 'Wash food bowls and keep the cage clean and safe.',
      showDetails: false
    },
    {
      title: 'Bird Exercise',
      category: 'Bird',
      image: '/bird-exercie.jpg',
      description: 'Give your bird safe space to fly and move.',
      details: 'Allow safe movement and activity suitable for your bird.',
      showDetails: false
    },
    {
      title: 'Bird Health Care',
      category: 'Bird',
      image: '/bird-health.jpg',
      description: 'Keep your bird away from smoke and harmful chemicals.',
      details: 'Observe your bird daily and consult an avian veterinarian when needed.',
      showDetails: false
    }

  ];

  // FILTERED CARE TIPS
  filteredCareTips: any[] = [...this.careTips];

  // FILTER FUNCTION
  filterCare(category: string): void {

    this.selectedCategory = category;

    if (category === 'All') {

      this.filteredCareTips = [...this.careTips];

    } else {

      this.filteredCareTips = this.careTips.filter(
        care => care.category === category
      );

    }

  }

  // READ MORE / READ LESS FUNCTION
  viewDetails(care: any): void {

    care.showDetails = !care.showDetails;

  }

}
