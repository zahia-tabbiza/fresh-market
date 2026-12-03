import { Component, inject, Input, input, output, signal } from '@angular/core';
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

  // Signals
  categories = signal<Category[]>([]);
  activeCategories = signal<string[]>([]);

  // Outputs
  searchKey = output<string>();
  order = output<string>();
  filterCategory = output<string[]>();
  // Init
  ngOnInit() {
    this.getCategories();
  }

  getCategories() {
    this.productService.getCategories().subscribe((data) => {
      this.categories.set(data);
      console.log(this.categories());
    });
  }
  // Search bar keyword callback
  onInput(value: string) {
    this.searchKey.emit(value);
  }

  // Ascending Descending callback
  onOrderChange(value: string) {
    console.log('here');
    this.order.emit(value);
  }

  clickButton(name: string) {
    if (this.activeCategories().includes(name)) {
      this.activeCategories.set(this.activeCategories().filter((x) => x !== name));
      console.log(this.activeCategories());
    } else {
      this.activeCategories.set([...this.activeCategories(), name]);
      console.log(this.activeCategories());
    }
    this.filterCategory.emit(this.activeCategories());
  }
}
