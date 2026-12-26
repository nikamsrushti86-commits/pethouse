
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pet-shop-cart-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pet-shop-cart-report.html',
  styleUrl: './pet-shop-cart-report.css'
})
export class PetShopCartReport implements OnInit {

  private apiUrl = 'http://localhost:5000/api/cart';

  carts: any[] = [];
  filteredCarts: any[] = [];

  searchText = '';

  loading = false;
  errorMessage = '';

  totalCarts = 0;
  totalProducts = 0;
  totalRevenue = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCartReport();
  }

  // ================= LOAD CART REPORT =================

  loadCartReport(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(`${this.apiUrl}/all`).subscribe({
      next: (response) => {

        if (response && response.success) {
          this.carts = response.carts || [];
          this.filteredCarts = [...this.carts];

          this.calculateSummary();
        } else {
          this.carts = [];
          this.filteredCarts = [];
        }

        this.loading = false;
      },

      error: (error) => {
        console.error('Cart Report Error:', error);

        this.errorMessage =
          'Failed to load Cart Report. Please check backend connection.';

        this.loading = false;
      }
    });
  }

  // ================= SUMMARY =================

  calculateSummary(): void {
    this.totalCarts = this.carts.length;

    this.totalProducts = this.carts.reduce(
      (total, cart) => {
        return total + (cart.items || []).reduce(
          (sum: number, item: any) => sum + Number(item.quantity || 0),
          0
        );
      },
      0
    );

    this.totalRevenue = this.carts.reduce(
      (total, cart) => total + Number(cart.totalAmount || 0),
      0
    );
  }

  // ================= SEARCH =================

  searchCartReport(): void {
    const search = this.searchText.trim().toLowerCase();

    if (!search) {
      this.filteredCarts = [...this.carts];
      return;
    }

    this.filteredCarts = this.carts.filter((cart) => {

      const userName =
        cart.userId?.name || cart.userName || '';

      const userEmail =
        cart.userId?.email || cart.userEmail || '';

      const productNames = (cart.items || [])
        .map((item: any) =>
          item.productId?.name ||
          item.productId?.productName ||
          item.productName ||
          ''
        )
        .join(' ');

      return (
        userName.toLowerCase().includes(search) ||
        userEmail.toLowerCase().includes(search) ||
        productNames.toLowerCase().includes(search)
      );
    });
  }

  // ================= USER DETAILS =================

  getUserName(cart: any): string {
    return cart.userId?.name || cart.userName || 'Unknown User';
  }

  getUserEmail(cart: any): string {
    return cart.userId?.email || cart.userEmail || 'N/A';
  }

  // ================= PRODUCT DETAILS =================

  getProductName(item: any): string {
    return item.productId?.name ||
           item.productId?.productName ||
           item.productName ||
           'Unknown Product';
  }

  getProductCategory(item: any): string {
    return item.category || 'N/A';
  }

  getItemTotal(item: any): number {
    return Number(item.price || 0) * Number(item.quantity || 0);
  }

  // ================= DATE =================

  getCartDate(cart: any): string {
    if (!cart.createdAt) {
      return 'N/A';
    }

    return new Date(cart.createdAt).toLocaleDateString('en-IN');
  }

  // ================= REFRESH =================

  refreshReport(): void {
    this.loadCartReport();
  }

}