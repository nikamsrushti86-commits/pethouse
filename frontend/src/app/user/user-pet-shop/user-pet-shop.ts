
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize, timeout } from 'rxjs/operators';

import { ApiService } from '../../services/services';
import { UserNavbar } from '../user-navbar/user-navbar';
import { UserFooter } from '../user-footer/user-footer';

// ================= PRODUCT INTERFACE =================

interface Product {
  _id: string;
  name: string;
  productName?: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating?: number;
}

// ================= CART INTERFACE =================

interface CartItem {
  product: Product;
  quantity: number;
}

// ================= COMPONENT =================

@Component({
  selector: 'app-user-pet-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, UserNavbar,UserFooter],
  templateUrl: './user-pet-shop.html',
  styleUrl: './user-pet-shop.css'
})
export class UserPetShop implements OnInit {

  // ================= VARIABLES =================

  products: Product[] = [];
  filteredProducts: Product[] = [];
  cartItems: CartItem[] = [];

  searchText = '';
  selectedCategory = 'All';

  categories: string[] = [
    'All',
    'Food',
    'Toys',
    'Accessories',
    'Grooming',
    'Health'
  ];

  loading = false;
  errorMessage = '';

  cartMessage = '';
  addedProductId = '';

  addingProductIds = new Set<string>();

  // ================= CONSTRUCTOR =================

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  // ================= NG ON INIT =================

  ngOnInit(): void {
    this.getProducts();
  }

  // ================= GET PRODUCTS =================

  getProducts(): void {

    this.loading = true;
    this.errorMessage = '';

    this.apiService.getProducts()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: (response: any) => {

          console.log('Products Response:', response);

          if (response.success === true) {

            this.products =
              response.products ||
              response.data ||
              [];

            this.filteredProducts = [...this.products];

            this.filterProducts();

          } else {

            this.products = [];
            this.filteredProducts = [];

            this.errorMessage =
              response.message || 'Products are not available.';
          }
        },

        error: (error: any) => {

          console.error('Get Products Error:', error);

          this.errorMessage =
            'Unable to load products. Please try again.';
        }

      });
  }

  // ================= PRODUCT IMAGE =================

  getProductImage(image: string): string {

    if (!image) {
      return 'assets/images/no-image.png';
    }

    if (image.startsWith('http')) {
      return image;
    }

    // Images are stored inside frontend/public folder
    return 'http://localhost:4200/' + encodeURIComponent(image);
  }

  // ================= IMAGE ERROR =================

  onImageError(event: Event): void {

    const img = event.target as HTMLImageElement;

    img.src = 'assets/images/no-image.png';
  }

  // ================= CATEGORY FILTER =================

  selectCategory(category: string): void {

    this.selectedCategory = category;

    this.filterProducts();
  }

  // ================= SEARCH FILTER =================

  filterProducts(): void {

    const search = this.searchText.trim().toLowerCase();

    this.filteredProducts = this.products.filter(
      (product: Product) => {

        const productName =
          (product.name || product.productName || '').toLowerCase();

        const productCategory =
          (product.category || '').toLowerCase();

        const productDescription =
          (product.description || '').toLowerCase();

        const matchesCategory =
          this.selectedCategory === 'All' ||
          productCategory === this.selectedCategory.toLowerCase();

        const matchesSearch =
          productName.includes(search) ||
          productCategory.includes(search) ||
          productDescription.includes(search);

        return matchesCategory && matchesSearch;
      }
    );
  }

  // ================= ADD TO CART =================

  addToCart(product: Product): void {

    if (this.addingProductIds.has(product._id)) {
      return;
    }

    this.cartMessage = '';
    this.addedProductId = '';

    // GET LOGGED IN USER

    const userString = localStorage.getItem('user');

    if (!userString) {

      this.cartMessage =
        'Please login to add products to cart.';

      return;
    }

    let user: any;

    try {

      user = JSON.parse(userString);

    } catch (error) {

      console.error('User Parsing Error:', error);

      this.cartMessage = 'Please login again.';

      return;
    }

    const userId = user._id || user.id;
    const userName = user.name || user.username;
    const userEmail = user.email;

    if (!userId || !userEmail) {

      this.cartMessage =
        'User details are missing. Please login again.';

      return;
    }

    // CART DATA

    const cartData = {
      userId: userId,
      userName: userName,
      userEmail: userEmail,
      productId: product._id,
      productName: product.name || product.productName,
      category: product.category,
      price: product.price,
      quantity: 1
    };

    // START LOADING

    this.addingProductIds.add(product._id);

    this.addingProductIds =
      new Set(this.addingProductIds);

    this.cdr.detectChanges();

    console.log('Adding Product:', product._id);

    // API CALL

    this.apiService.addToCart(cartData)
      .pipe(

        timeout(15000),

        finalize(() => {

          this.addingProductIds.delete(product._id);

          this.addingProductIds =
            new Set(this.addingProductIds);

          console.log(
            'Adding state reset:',
            product._id
          );

          this.cdr.detectChanges();
        })

      )
      .subscribe({

        next: (response: any) => {

          console.log('Cart API Response:', response);

          if (response.success === true) {

            const existingItem = this.cartItems.find(
              item => item.product._id === product._id
            );

            if (existingItem) {

              existingItem.quantity++;

            } else {

              this.cartItems.push({
                product: product,
                quantity: 1
              });
            }

            this.cartMessage =
              response.message ||
              'Product Added To Cart Successfully! ❤️';

            this.addedProductId = product._id;

          } else {

            this.cartMessage =
              response.message ||
              'Unable to add product to cart.';

            this.addedProductId = '';
          }

          this.cdr.detectChanges();
        },

        error: (error: any) => {

          console.error('Cart API Error:', error);

          if (error.name === 'TimeoutError') {

            this.cartMessage =
              'Request timed out. Please try again.';

          } else {

            this.cartMessage =
              error.error?.message ||
              'Something went wrong while adding product.';
          }

          this.addedProductId = '';

          this.cdr.detectChanges();
        }

      });
  }

  // ================= INCREASE QUANTITY =================

  increaseQuantity(item: CartItem): void {

    item.quantity++;

  }

  // ================= DECREASE QUANTITY =================

  decreaseQuantity(item: CartItem): void {

    if (item.quantity > 1) {

      item.quantity--;

    } else {

      this.removeFromCart(item);
    }
  }

  // ================= REMOVE FROM CART =================

  removeFromCart(item: CartItem): void {

    this.cartItems = this.cartItems.filter(
      cartItem => cartItem.product._id !== item.product._id
    );
  }

  // ================= ITEM TOTAL =================

  getItemTotal(item: CartItem): number {

    return item.product.price * item.quantity;
  }

  // ================= CART COUNT =================

  get cartCount(): number {

    return this.cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  // ================= GRAND TOTAL =================

  get cartTotal(): number {

    return this.cartItems.reduce(
      (total, item) =>
        total + (item.product.price * item.quantity),
      0
    );
  }

}
