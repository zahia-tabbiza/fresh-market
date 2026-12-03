import { Component, computed, inject, signal } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { ProductService } from '../../services/products';
import { Product } from '../../models/product';
import { Category } from '../../models/category';
import { ProductCard } from '../../components/product-card/product-card';
import { FilterBar } from '../../components/filter-bar/filter-bar';

@Component({
  selector: 'app-home',
  imports: [ProductCard, FilterBar, MatPaginator],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  filteredProducts = signal<Product[]>([]);

  pageSize = signal<number>(12);
  pageIndex = signal<number>(0);

  keywordSearch = signal<string>('');
  orderSearch = signal<string>('');
  categoriesSearch = signal<string[]>([]);

  pagedProducts = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredProducts().slice(start, start + this.pageSize());
  });

  ngOnInit() {
    this.getProducts();
    this.getCategories();
  }

  getProducts() {
    this.productService.getProducts().subscribe((data) => {
      this.products.set(data);
      this.filterAllProducts();
    });
  }

  getCategories() {
    this.productService.getCategories().subscribe((data) => this.categories.set(data));
  }

  onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  filterAllProducts() {
    this.pageIndex.set(0);
    this.filterKeyword();
    this.filterCategory();
    this.filterOrder();
  }

  searchKeyword(keyword: string) {
    this.keywordSearch.set(keyword);
    this.filterAllProducts();
  }

  filterKeyword() {
    const k = this.keywordSearch().toLowerCase();
    this.filteredProducts.set(
      this.products().filter((p) => {
        const cat = this.categories().find((c) => c.id === p.category);
        const catName = cat ? cat.name.toLowerCase() : '';
        return p.name.toLowerCase().startsWith(k) || catName.includes(k);
      }),
    );
  }

  orderAscDesc(order: string) {
    this.orderSearch.set(order);
    this.filterAllProducts();
  }

  filterOrder() {
    if (this.orderSearch() === 'asc') {
      this.filteredProducts.set([...this.filteredProducts()].sort(sortAsc));
    } else if (this.orderSearch() === 'des') {
      this.filteredProducts.set([...this.filteredProducts()].sort(sortAsc).reverse());
    }

    function sortAsc(a: Product, b: Product) {
      return a.price - b.price;
    }
  }

  selectedCategories(selectedValues: string[]) {
    this.categoriesSearch.set(selectedValues);
    this.filterAllProducts();
  }

  filterCategory() {
    const cats = this.categoriesSearch();
    if (cats.length === 0) {
      return;
    }
    this.filteredProducts.set(this.filteredProducts().filter((p) => cats.includes(p.category)));
  }
}
