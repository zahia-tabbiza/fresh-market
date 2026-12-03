import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  // Get all products
  getProducts() {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  // Get one product by ID
  getProductById(id: string) {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  // Add a product
  addProduct(product: Omit<Product, 'id'>) {
    return this.http.post<Product>(`${this.apiUrl}/products`, product);
  }

  // Update a product

  updateProduct(id: string, product: Omit<Product, 'id'>) {
    return this.http.put(`${this.apiUrl}/products/${id}`, product);
  }
  // Delete a product
  deleteProduct(id: string) {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }

  // Get categories in DB
  getCategories() {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  // Add a category
  addCategory(category: Omit<Category, 'id'>) {
    return this.http.post<Category>(`${this.apiUrl}/categories`, category);
  }
}
