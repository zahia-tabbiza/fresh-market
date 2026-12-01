import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../services/products';
import { Product } from '../../models/product';
import { Category } from '../../models/category';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);

  ngOnInit() {
    this.getProducts();
    this.getCategories();
  }
  // Fetch products in DB
  getProducts() {
    this.productService.getProducts().subscribe((data) => {
      this.products.set(data);
    });
  }
  // Fetch categories in DB
  getCategories() {
    this.productService.getProducts().subscribe((data) => {
      this.categories.set(data);
    });
  }
}
