
import { Routes } from '@angular/router';

// ================= GUEST COMPONENTS =================

import { Home } from './guest/home/home';
import { PetsGallery } from './guest/pets-gallery/pets-gallery';
import { PetAdoptionCenter } from './guest/pet-adoption-center/pet-adoption-center';
import { PetCareTips } from './guest/pet-care-tips/pet-care-tips';
import { VeterinaryDoctors } from './guest/veterinary-doctors/veterinary-doctors';
import { PetShop } from './guest/pet-shop/pet-shop';
import { LostFoundPets } from './guest/lost-found-pets/lost-found-pets';
import { SuccessStories } from './guest/success-stories/success-stories';
import { Testimonials } from './guest/testimonials/testimonials';
import { ContactUs } from './guest/contact-us/contact-us';
import { Register } from './guest/register/register';
import { Login } from './guest/login/login';

// ================= USER COMPONENTS =================

import { UserHome } from './user/user-home/user-home';
import { ViewPetsGallery } from './user/view-pets-gallery/view-pets-gallery';
import { UserPetShop } from './user/user-pet-shop/user-pet-shop';
import { AdoptPet } from './user/adopt-pet/adopt-pet';
import { MyAdoptionRequests } from './user/my-adoption-requests/my-adoption-requests';
import { Profile } from './user/profile/profile';
import { Feedback } from './user/feedback/feedback';
import { BookVeterinary } from './user/book-veterinary/book-veterinary';
import { BookGrooming } from './user/book-grooming/book-grooming';
import { VolunteerDonate } from './user/volunteer-donate/volunteer-donate';
import { EnquiryContact } from './user/enquiry-contact/enquiry-contact';

// ================= ADMIN COMPONENTS =================

import { AdminLayout } from './admin/admin-layout/admin-layout';
import { Dashbord } from './admin/dashbord/dashbord';
import { ManagePets } from './admin/manage-pets/manage-pets';
import { AddPet } from './admin/add-pet/add-pet';
import { EditPet } from './admin/edit-pet/edit-pet';
import { ManageServices } from './admin/manage-services/manage-services';
import { ManageBookings } from './admin/manage-bookings/manage-bookings';
import { ManageUsers } from './admin/manage-users/manage-users';
import { ManageFeedback } from './admin/manage-feedback/manage-feedback';
import { ManageEnquiries } from './admin/manage-enquiries/manage-enquiries';
import { ManageLostFound } from './admin/manage-lost-found/manage-lost-found';
import { ManageDonationsVolunteers } from './admin/manage-donations-volunteers/manage-donations-volunteers';
import { ManageAdoptionReduests } from './admin/manage-adoption-reduests/manage-adoption-reduests';
import { ManageVeterinaryDoctors } from './admin/manage-veterinary-doctors/manage-veterinary-doctors';

// MANAGE PRODUCTS
import { ManageProducts } from './admin/manage-products/manage-products';

// PET SHOP CART REPORT
import { PetShopCartReport } from './admin/pet-shop-cart-report/pet-shop-cart-report';

// ================= ALL ROUTES =================

export const routes: Routes = [

  // DEFAULT ROUTE
  {
    path: '',
    redirectTo: 'guest/home',
    pathMatch: 'full'
  },

  // ================= GUEST ROUTES =================

  { path: 'guest/home', component: Home },
  { path: 'guest/pets-gallery', component: PetsGallery },
  { path: 'guest/pet-adoption-center', component: PetAdoptionCenter },
  { path: 'guest/pet-care-tips', component: PetCareTips },
  { path: 'guest/veterinary-doctors', component: VeterinaryDoctors },
  { path: 'guest/pet-shop', component: PetShop },
  { path: 'guest/lost-found-pets', component: LostFoundPets },
  { path: 'guest/success-stories', component: SuccessStories },
  { path: 'guest/testimonials', component: Testimonials },
  { path: 'guest/contact-us', component: ContactUs },
  { path: 'guest/register', component: Register },
  { path: 'guest/login', component: Login },

  // ================= USER ROUTES =================

  { path: 'user', component: UserHome, pathMatch: 'full' },

  { path: 'user/view-pets-gallery', component: ViewPetsGallery },

  { path: 'user/pet-shop', component: UserPetShop },

  { path: 'user/adopt-pet', component: AdoptPet },

  { path: 'user/my-adoption-requests', component: MyAdoptionRequests },

  { path: 'user/profile', component: Profile },

  { path: 'user/feedback', component: Feedback },

  { path: 'user/enquiry', component: EnquiryContact },

  {
    path: 'user/contact',
    redirectTo: 'user/enquiry',
    pathMatch: 'full'
  },

  { path: 'user/book-veterinary', component: BookVeterinary },

  { path: 'user/book-grooming', component: BookGrooming },

  { path: 'user/volunteer-donate', component: VolunteerDonate },

  // ================= ADMIN ROUTES =================

  {
    path: 'admin',
    component: AdminLayout,
    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      { path: 'dashboard', component: Dashbord },

      { path: 'manage-pets', component: ManagePets },

      { path: 'manage-products', component: ManageProducts },

      // PET SHOP CART REPORT
      { path: 'pet-shop-cart-report', component: PetShopCartReport },

      { path: 'add-pet', component: AddPet },

      { path: 'edit-pet/:id', component: EditPet },

      { path: 'manage-users', component: ManageUsers },

      { path: 'manage-adoption-requests', component: ManageAdoptionReduests },

      { path: 'manage-services', component: ManageServices },

      { path: 'manage-veterinary-doctors', component: ManageVeterinaryDoctors },

      { path: 'manage-bookings', component: ManageBookings },

      { path: 'manage-feedback', component: ManageFeedback },

      { path: 'manage-enquiries', component: ManageEnquiries },

      { path: 'manage-lost-found', component: ManageLostFound },

      { path: 'manage-donations-volunteers', component: ManageDonationsVolunteers }

    ]
  },

  // INVALID URL
  { path: '**', redirectTo: 'guest/home' }

];
