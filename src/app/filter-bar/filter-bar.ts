import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  imports: [],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
})
export class FilterBar {
  searchKey = output<string>();
  order = output<string>();
  // Search bar keyword callback
  onInput(value: string) {
    this.searchKey.emit(value);
  }

  // Ascending Descending callback
  onOrderChange(value: string) {
    console.log("here")
    this.order.emit(value);
  }
  
}
