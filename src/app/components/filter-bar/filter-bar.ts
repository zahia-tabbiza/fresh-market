import { Component, inject, output, signal } from '@angular/core';
import { Category } from '../../models/category';
import { ProductService } from '../../services/products';

@Component({
  selector: 'app-filter-bar',
  imports: [],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
})
export class FilterBar {
  private productService = inject(ProductService);

  categories = signal<Category[]>([]);
  activeCategories = signal<string[]>([]);

  searchKey = output<string>();
  order = output<string>();
  filterCategory = output<string[]>();

  ngOnInit() {
    this.productService.getCategories().subscribe((data) => this.categories.set(data));
  }

  onInput(value: string) {
    this.searchKey.emit(value);
  }

  onOrderChange(value: string) {
    this.order.emit(value);
  }

  clickButton(id: string) {
    if (this.activeCategories().includes(id)) {
      this.activeCategories.set(this.activeCategories().filter((x) => x !== id));
    } else {
      this.activeCategories.set([...this.activeCategories(), id]);
    }
    this.filterCategory.emit(this.activeCategories());
  }
}