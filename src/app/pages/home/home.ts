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
  keywordSearch = signal<string>('');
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
    this.keywordSearch.set(keyword);
    if (!keyword) {
      this.filteredProducts.set(this.products());
    }
    this.filteredProducts.set(
      this.filteredProducts().filter(
        (p) =>
          p.name.toLowerCase().startsWith(keyword.toLowerCase()) ||
          p.category.toLowerCase().includes(keyword.toLowerCase()),
      ),
    );
  }

  orderAscDesc(order: string) {
    // Ascending : Returns array sorted by price
    if (order === 'asc') {
      this.filteredProducts.set(this.filteredProducts().sort(sortAsc));
      return;
    }

    // Descending : Returns array sorted by price, reversed
    if (order === 'des') {
      this.filteredProducts.set(this.filteredProducts().sort(sortAsc).reverse());
      return;

      // If empty or other, return the list as a basic sort
    } else {
      this.filteredProducts.set(this.products());
      this.searchKeyword(this.keywordSearch());
    }
    function sortAsc(a: Product, b: Product) {
      if (a.price < b.price) {
        return -1;
      }
      if (a.price > b.price) {
        return 1;
      }
      return 0;
    }
  }
}
