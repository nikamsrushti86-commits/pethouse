
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/services';

interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  status?: string;
}

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css'
})
export class ManageUsers implements OnInit {

  users: User[] = [];
  searchText = '';

  // SELECTED USER
  selectedUser: User | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // LOAD USERS
  loadUsers(): void {
    this.apiService.getUsers().subscribe({

      next: (response: any) => {
        this.users = Array.isArray(response)
          ? response
          : response.users || [];

        console.log('Users Loaded:', this.users);
      },

      error: (error: any) => {
        console.error('Users Loading Error:', error);
      }

    });
  }

  // SEARCH USERS
  get filteredUsers(): User[] {

    const search = this.searchText.toLowerCase().trim();

    return this.users.filter(user =>
      user.name?.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search)
    );
  }

  // ACTIVE USERS
  get activeUsers(): number {

    return this.users.filter(user =>
      (user.status || 'Active') === 'Active'
    ).length;
  }

  // VIEW USER DETAILS
  viewUser(user: User): void {
    this.selectedUser = user;
  }

  // CLOSE USER DETAILS
  closeUser(): void {
    this.selectedUser = null;
  }

  // DELETE USER
  deleteUser(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) {
      return;
    }

    this.apiService.deleteUser(id).subscribe({

      next: (response: any) => {
        alert('User deleted successfully!');
        this.loadUsers();

        if (this.selectedUser?._id === id) {
          this.closeUser();
        }
      },

      error: (error: any) => {
        console.error('Delete User Error:', error);

        alert(
          error.error?.message || 'Unable to delete user.'
        );
      }

    });
  }

}
