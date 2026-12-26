
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

@Component({
  selector: 'app-manage-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-services.html',
  styleUrl: './manage-services.css'
})
export class ManageServices implements OnInit {

  // SERVICES LIST
  services: any[] = [];

  loading = false;

  // ADD / EDIT FORM
  serviceForm: any = {
    serviceName: '',
    description: '',
    price: '',
    duration: '',
    status: 'Active'
  };

  isEditing = false;
  editingId = '';
  showForm = false;

  constructor(private apiService: ApiService) {}

  // INITIAL LOAD
  ngOnInit(): void {
    this.loadServices();
  }

  // COUNT ACTIVE SERVICES
  get activeServicesCount(): number {
    return (this.services || []).filter(
      (service: any) => service.status === 'Active'
    ).length;
  }

  // LOAD ALL SERVICES
  loadServices(): void {
    this.loading = true;

    this.apiService.getServices().subscribe({

      next: (response: any) => {

        console.log('Services API Response:', response);

        this.services = Array.isArray(response?.services)
          ? response.services
          : [];

        console.log('Services Loaded:', this.services);

        this.loading = false;
      },

      error: (error: any) => {

        console.error('Load Services Error:', error);

        this.services = [];
        this.loading = false;

        alert('Unable to load services!');
      }

    });
  }

  // OPEN ADD FORM
  openAddForm(): void {

    this.resetForm();

    this.showForm = true;
  }

  // SAVE / UPDATE SERVICE
  saveService(): void {

    if (
      !this.serviceForm.serviceName ||
      !this.serviceForm.description ||
      this.serviceForm.price === '' ||
      this.serviceForm.price === null ||
      !this.serviceForm.duration
    ) {

      alert('Please fill all required fields!');

      return;
    }

    const request = this.isEditing
      ? this.apiService.updateService(
          this.editingId,
          this.serviceForm
        )
      : this.apiService.addService(this.serviceForm);

    request.subscribe({

      next: (response: any) => {

        alert(
          response.message || 'Service saved successfully! ❤️'
        );

        this.showForm = false;

        this.resetForm();

        this.loadServices();
      },

      error: (error: any) => {

        console.error('Save Service Error:', error);

        alert(
          error.error?.message || 'Unable to save service!'
        );
      }

    });
  }

  // EDIT SERVICE
  editService(service: any): void {

    this.isEditing = true;

    this.editingId = service._id;

    this.serviceForm = {

      serviceName: service.serviceName || '',
      description: service.description || '',
      price: service.price ?? '',
      duration: service.duration || '',
      status: service.status || 'Active'

    };

    this.showForm = true;
  }

  // DELETE SERVICE
  deleteService(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this service?'
    );

    if (!confirmDelete) {
      return;
    }

    this.apiService.deleteService(id).subscribe({

      next: (response: any) => {

        alert(
          response.message || 'Service deleted successfully!'
        );

        this.loadServices();
      },

      error: (error: any) => {

        console.error('Delete Service Error:', error);

        alert('Unable to delete service!');
      }

    });
  }

  // RESET FORM
  resetForm(): void {

    this.serviceForm = {

      serviceName: '',
      description: '',
      price: '',
      duration: '',
      status: 'Active'

    };

    this.isEditing = false;

    this.editingId = '';
  }

  // CLOSE FORM
  closeForm(): void {

    this.showForm = false;

    this.resetForm();
  }

}
