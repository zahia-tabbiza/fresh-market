import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../services/products';
import { Product } from '../../models/product';
import { Category } from '../../models/category';
import { ProductCard } from '../../components/product-card/product-card';
import { FilterBar } from '../../filter-bar/filter-bar';

@Component({
  selector: 'app-home',
  imports: [ProductCard, FilterBar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);

  filteredProducts = signal<Product[]>([]);
  ngOnInit() {
    this.getProducts();
    this.getCategories();
  }
  // Fetch products in DB
  getProducts() {
    this.productService.getProducts().subscribe((data) => {
      this.products.set(data);
      this.filteredProducts.set(data);
    });
  }
  // Fetch categories in DB
  getCategories() {
    this.productService.getProducts().subscribe((data) => {
      this.categories.set(data);
    });
  }

  // Search by keyword from navbar
  searchKeyword(keyword: string) {
    if (!keyword) {
      this.filteredProducts.set(this.products());
    }
    this.filteredProducts.set(
      this.filteredProducts().filter(
        (p) =>
          p.name.toLowerCase().includes(keyword.toLowerCase()) ||
          p.category.toLowerCase().includes(keyword.toLowerCase()),
      ),
    );
  }
}
