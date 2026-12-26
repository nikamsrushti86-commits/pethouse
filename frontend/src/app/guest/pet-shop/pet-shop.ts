
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { ApiService } from '../../services/services';
import { finalize, timeout } from 'rxjs';
import { GuestFooter } from '../guest-footer/guest-footer';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
}

interface CartItem extends Product {
  quantity: number;
}

@Component({
  selector: 'app-pet-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, GuestNavbar,GuestFooter],
  templateUrl: './pet-shop.html',
  styleUrl: './pet-shop.css'
})
export class PetShop implements OnInit {

  searchText: string = '';
  selectedCategory: string = 'All';

  products: Product[] = [];
  cart: CartItem[] = [];

  loading: boolean = false;
  errorMessage: string = '';

  categories: string[] = [
    'All',
    'Food',
    'Grooming',
    'Toys',
    'Accessories'
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  // ================= LOAD PRODUCTS =================

  loadProducts(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getProducts()
      .pipe(
        timeout(10000),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({

        next: (response: any) => {

          if (response && response.success && Array.isArray(response.products)) {

            this.products = response.products.map((product: any) => ({
              id: product._id,
              name: product.name,
              category: product.category,
              price: product.price,
              image: product.image,
              description: product.description,
              rating: product.rating
            }));

          } else {

            this.products = [];
            this.errorMessage = 'No products received from server.';

          }

        },

        error: (error: any) => {

          console.error('Products Loading Error:', error);

          if (error.name === 'TimeoutError') {
            this.errorMessage =
              'Server response is taking too long. Please try again.';
          } else {
            this.errorMessage =
              'Unable to load products. Please check backend server.';
          }

        }

      });

  }

  // ================= FILTER CATEGORY =================

  filterProducts(category: string): void {
    this.selectedCategory = category;
  }

  // ================= TRACK PRODUCT =================

  trackByProductId(index: number, product: Product): string {
    return product.id;
  }

  // ================= TRACK CART ITEM =================

  trackByCartItemId(index: number, item: CartItem): string {
    return item.id;
  }

  // ================= FILTER PRODUCTS =================

  get filteredProducts(): Product[] {

    return this.products.filter(product => {

      const matchesCategory =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(
          this.searchText.toLowerCase().trim()
        );

      return matchesCategory && matchesSearch;

    });

  }

  // ================= CART COUNT =================

  get cartCount(): number {

    return this.cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

  }

  // ================= CART TOTAL =================

  get cartTotal(): number {

    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

  }

  // ================= ADD TO CART =================

  addToCart(product: Product): void {

    const existingItem = this.cart.find(
      item => item.id === product.id
    );

    if (existingItem) {

      existingItem.quantity++;

    } else {

      this.cart.push({
        ...product,
        quantity: 1
      });

    }

    alert(`${product.name} added to cart! ❤️`);

  }

  // ================= INCREASE QUANTITY =================

  increaseQuantity(index: number): void {

    if (this.cart[index]) {
      this.cart[index].quantity++;
    }

  }

  // ================= DECREASE QUANTITY =================

  decreaseQuantity(index: number): void {

    if (this.cart[index] && this.cart[index].quantity > 1) {
      this.cart[index].quantity--;
    }

  }

  // ================= REMOVE CART ITEM =================

  removeFromCart(index: number): void {

    if (index >= 0 && index < this.cart.length) {
      this.cart.splice(index, 1);
    }

  }

  // ================= CHECKOUT =================

  checkout(): void {

    if (this.cart.length === 0) {

      alert('Your cart is empty!');
      return;

    }

    const confirmCheckout = confirm(
      `Your total amount is ₹${this.cartTotal}. Please login to continue checkout.`
    );

    if (confirmCheckout) {

      alert(
        'Please login or register to complete your order! ❤️'
      );

    }

  }

  // ================= CLEAR CART =================

  clearCart(): void {
    this.cart = [];
  }

}
