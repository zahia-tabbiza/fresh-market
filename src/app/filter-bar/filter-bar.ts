import { Component, output } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  imports: [],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
})
export class FilterBar {
  searchKey = output<string>();
  onInput(value: string) {
    this.searchKey.emit(value);
  }
}
