import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Category } from '../models/category';
import { firstValueFrom } from 'rxjs';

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

  // Deletes a category
  async deleteCategory(category: Category) {
    const products = await firstValueFrom(this.http.get<Product[]>(`${this.apiUrl}/products`));

    if (products.some((p) => p.category === category.name)) {
      throw new Error('Impossible de supprimer : Cette catégorie contient des produits');
    }
    return firstValueFrom(this.http.delete<Category>(`${this.apiUrl}/categories/${category.id}`));
  }
  updateCategory(category: Category) {
    return this.http.put<Category>(`${this.apiUrl}/categories/${category.id}`, category);
  }
}
