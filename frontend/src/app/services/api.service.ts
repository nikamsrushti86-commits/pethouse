
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // REGISTER API
  register(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/auth/register`, data
    );
  }

  // LOGIN API
  login(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/auth/login`, data
    );
  }

  // GET ALL PETS
  getAllPets(): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/pets`
    );
  }

  // GET USER ADOPTION REQUESTS
  getUserAdoptions(userId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/adoptions/user/${userId}`
    );
  }

  // GET USER VETERINARY APPOINTMENTS
  getUserVeterinary(userId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/veterinary/user/${userId}`
    );
  }

  // GET USER GROOMING BOOKINGS
  getUserGroomings(userId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/grooming/user/${userId}`
    );
  }

}
