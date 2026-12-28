
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'https://pethouse-backend-yysv.onrender.com/api';

  constructor(private http: HttpClient) {}

  // ================= AUTH =================

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  }

  // ================= PETS =================

  addPet(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/pets`, data);
  }

  getPets(): Observable<any> {
    return this.http.get(`${this.apiUrl}/pets`);
  }

  getPetById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/pets/${id}`);
  }

  updatePet(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/pets/${id}`, data);
  }

  deletePet(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pets/${id}`);
  }

  // ================= USERS =================

  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`);
  }

  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/users/${id}`);
  }

  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${id}`, data);
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`);
  }

  // ================= FEEDBACK =================

  submitFeedback(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/feedback`, data);
  }

  getFeedback(): Observable<any> {
    return this.http.get(`${this.apiUrl}/feedback`);
  }

  deleteFeedback(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/feedback/${id}`);
  }

  // ================= ENQUIRIES =================

  createEnquiry(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/enquiries`, data);
  }

  getEnquiries(): Observable<any> {
    return this.http.get(`${this.apiUrl}/enquiries`);
  }

  updateEnquiryStatus(id: string, status: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/enquiries/${id}/status`,
      { status }
    );
  }

  deleteEnquiry(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/enquiries/${id}`);
  }

  // ================= LOST & FOUND =================

  createLostFound(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/lost-found`, data);
  }

  getLostFound(): Observable<any> {
    return this.http.get(`${this.apiUrl}/lost-found`);
  }

  deleteLostFound(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/lost-found/${id}`);
  }

  updateLostFoundStatus(id: string, status: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/lost-found/${id}/status`,
      { status }
    );
  }

  // ================= VOLUNTEERS =================

  registerVolunteer(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/volunteers/register`, data);
  }

  getVolunteers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/volunteers/all`);
  }

  deleteVolunteer(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/volunteers/${id}`);
  }

  // ================= DONATIONS =================

  submitDonation(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/volunteers/donate`, data);
  }

  getDonations(): Observable<any> {
    return this.http.get(`${this.apiUrl}/donations`);
  }

  deleteDonation(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/donations/${id}`);
  }

  // ================= ADOPTION =================

  createAdoption(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/adoptions`, data);
  }

  getUserAdoptions(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/adoptions/user/${userId}`);
  }

  getAllAdoptions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/adoptions`);
  }

  updateAdoptionStatus(id: string, status: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/adoptions/${id}/status`,
      { status }
    );
  }

  getMyAdoptions(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/adoptions/user/${userId}`);
  }

  // ================= PRODUCTS =================

  addProduct(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/products`, data);
  }

  getProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products`);
  }

  updateProduct(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/products/${id}`, data);
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }

  // ================= SERVICES =================

  addService(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/services`, data);
  }

  getServices(): Observable<any> {
    return this.http.get(`${this.apiUrl}/services`);
  }

  updateService(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/services/${id}`, data);
  }

  deleteService(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/services/${id}`);
  }

  // ================= BOOKINGS =================

  getBookings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/bookings`);
  }

  // ================= GROOMING =================

  getGroomings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/grooming`);
  }

  createGrooming(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/grooming`, data);
  }

  updateGroomingStatus(id: string, status: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/grooming/${id}/status`,
      { status }
    );
  }

  deleteGrooming(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/grooming/${id}`);
  }

  // ================= VETERINARY =================

  createVeterinaryAppointment(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/veterinary`, data);
  }

  getVeterinaryAppointments(): Observable<any> {
    return this.http.get(`${this.apiUrl}/veterinary`);
  }

  updateVeterinaryStatus(id: string, status: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/veterinary/${id}/status`,
      { status }
    );
  }

  deleteVeterinaryAppointment(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/veterinary/${id}`);
  }

  // ================= CART =================

  addToCart(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/cart/add`, data);
  }

  getAllCarts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/cart/all`);
  }

  getUserCart(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/cart/user/${userId}`);
  }

}
