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
  getProducts() {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  getCategories() {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  addProduct(product: Omit<Product, 'id'>) {
    return this.http.post<Product>(`${this.apiUrl}/products`, product);
  }
  addCategory(category: Omit<Category, 'id'>) {
    return this.http.post<Category>(`${this.apiUrl}/categories`, category);
  }
  deleteProduct(id: string) {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }
}
