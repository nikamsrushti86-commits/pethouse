import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  }

  addPet(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/pets`, data);
  }

  getPets(): Observable<any> {
    return this.http.get(`${this.apiUrl}/pets`);
  }

  updatePet(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/pets/${id}`, data);
  }

  deletePet(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pets/${id}`);
  }
}