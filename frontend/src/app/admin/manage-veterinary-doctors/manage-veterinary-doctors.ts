import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-manage-veterinary-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-veterinary-doctors.html',
  styleUrls: ['./manage-veterinary-doctors.css']
})
export class ManageVeterinaryDoctors implements OnInit {

  private apiUrl = 'http://localhost:5000/api/veterinary/doctors';

  doctors: any[] = [];

  isEditMode = false;
  editDoctorId: string | null = null;

  doctor = {
    name: '',
    specialization: '',
    qualification: '',
    experience: '',
    phone: '',
    email: '',
    address: '',
    image: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getDoctors();
  }

  // GET DOCTORS
  getDoctors(): void {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (response) => {
        console.log('Doctors API Response:', response);

        if (Array.isArray(response)) {
          this.doctors = response;
        } else if (response && Array.isArray(response.doctors)) {
          this.doctors = response.doctors;
        } else if (response && Array.isArray(response.data)) {
          this.doctors = response.data;
        } else {
          this.doctors = [];
        }
      },
      error: (error) => {
        console.error('Error fetching doctors:', error);
        this.doctors = [];
      }
    });
  }

  // ADD DOCTOR
  addDoctor(): void {
    if (!this.doctor.name || !this.doctor.specialization) {
      alert('Please fill required fields!');
      return;
    }

    this.http.post<any>(this.apiUrl, this.doctor).subscribe({
      next: (response) => {
        alert('Veterinary Doctor Added Successfully!');
        this.resetForm();
        this.getDoctors();
      },
      error: (error) => {
        console.error('Add Doctor Error:', error);
        alert('Failed to add doctor!');
      }
    });
  }

  // EDIT DOCTOR
  editDoctor(doc: any): void {
    this.isEditMode = true;
    this.editDoctorId = doc._id;

    this.doctor = {
      name: doc.name || '',
      specialization: doc.specialization || '',
      qualification: doc.qualification || '',
      experience: doc.experience || '',
      phone: doc.phone || '',
      email: doc.email || '',
      address: doc.address || '',
      image: doc.image || ''
    };

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // UPDATE DOCTOR
  updateDoctor(): void {
    if (!this.editDoctorId) {
      return;
    }

    this.http.put<any>(
      `${this.apiUrl}/${this.editDoctorId}`,
      this.doctor
    ).subscribe({
      next: (response) => {
        alert('Veterinary Doctor Updated Successfully!');
        this.resetForm();
        this.getDoctors();
      },
      error: (error) => {
        console.error('Update Doctor Error:', error);
        alert('Failed to update doctor!');
      }
    });
  }

  // DELETE DOCTOR
  deleteDoctor(id: string): void {
    if (!confirm('Are you sure you want to delete this doctor?')) {
      return;
    }

    this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe({
      next: (response) => {
        alert('Doctor Deleted Successfully!');
        this.getDoctors();
      },
      error: (error) => {
        console.error('Delete Doctor Error:', error);
        alert('Failed to delete doctor!');
      }
    });
  }

  // IMAGE ERROR
  imageError(event: any): void {
    event.target.src = '/default-doctor.png';
  }

  // RESET FORM
  resetForm(): void {
    this.isEditMode = false;
    this.editDoctorId = null;

    this.doctor = {
      name: '',
      specialization: '',
      qualification: '',
      experience: '',
      phone: '',
      email: '',
      address: '',
      image: ''
    };
  }
}