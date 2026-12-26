
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/services';

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
}

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './manage-products.html',
  styleUrl: './manage-products.css'
})
export class ManageProducts implements OnInit {

  searchText = '';

  products: Product[] = [];

  loading = false;

  successMessage = '';

  errorMessage = '';

  newProduct = {
    name: '',
    category: 'Food',
    price: 0,
    image: '',
    description: '',
    rating: 4.5
  };

  constructor(private apiService: ApiService) {}

  // ================= LOAD PRODUCTS =================

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;

    this.apiService.getProducts().subscribe({
      next: (response) => {
        this.products = response.products || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Products Fetch Error:', error);
        this.errorMessage = 'Unable to load products!';
        this.loading = false;
      }
    });
  }

  // ================= SEARCH PRODUCTS =================

  get filteredProducts(): Product[] {
    const search = this.searchText.toLowerCase().trim();

    return this.products.filter(product =>
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  }

  // ================= ADD PRODUCT =================

  addProduct(): void {

    if (
      !this.newProduct.name.trim() ||
      !this.newProduct.category ||
      this.newProduct.price <= 0 ||
      !this.newProduct.image.trim() ||
      !this.newProduct.description.trim()
    ) {
      alert('Please fill all product details!');
      return;
    }

    this.apiService.addProduct(this.newProduct).subscribe({
      next: (response) => {
        this.successMessage = response.message || 'Product Added Successfully! ❤️';

        alert(this.successMessage);

        this.newProduct = {
          name: '',
          category: 'Food',
          price: 0,
          image: '',
          description: '',
          rating: 4.5
        };

        this.loadProducts();
      },

      error: (error) => {
        console.error('Product Add Error:', error);
        this.errorMessage =
          error.error?.message || 'Product Add Failed!';
        alert(this.errorMessage);
      }
    });
  }

  // ================= DELETE PRODUCT =================

  deleteProduct(id: string): void {

    if (confirm('Are you sure you want to delete this product?')) {

      this.apiService.deleteProduct(id).subscribe({
        next: (response) => {
          this.successMessage =
            response.message || 'Product Deleted Successfully! ❤️';

          alert(this.successMessage);

          this.loadProducts();
        },

        error: (error) => {
          console.error('Product Delete Error:', error);
          this.errorMessage =
            error.error?.message || 'Product Delete Failed!';
          alert(this.errorMessage);
        }
      });

    }
  }

}
