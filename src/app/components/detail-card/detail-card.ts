import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-detail-card',
  imports: [],
  templateUrl: './detail-card.html',
  styleUrl: './detail-card.css',
})
export class DetailCard {
  product = input.required<Product>();
  close = output<void>();
  addToCart = output<Product>();

  onCloseDetail() {
    this.close.emit();
  }

  onAddToCart() {
    this.addToCart.emit(this.product());
  }
}
