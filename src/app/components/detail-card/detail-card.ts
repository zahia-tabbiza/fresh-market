import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductCart } from '../../models/user';
import { ProductService } from '../../services/products';
import { AuthService } from '../../services/auth';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detail-card',
  imports: [FormsModule, RouterLink],
  templateUrl: './detail-card.html',
  styleUrl: './detail-card.css',
})
export class DetailCard {
  authService = inject(AuthService);

  private productService = inject(ProductService);
  categoryName = signal('');

  product = input.required<Product>();
  close = output<void>();
  addToCart = output<ProductCart>();

  quantity = 1;

  ngOnInit() {
    this.getCategory();
  }

  getCategory() {
    this.productService.getCategories().subscribe((data) => {
      const c = data.find((c) => c.id === this.product().category);
      this.categoryName.set(c ? c.name : '');
    });
  }
  onCloseDetail() {
    this.close.emit();
  }

  increase() {
    if (this.quantity < this.product().stock) {
      this.quantity++;
    }
  }

  decrease() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  checkQuantity() {
    this.quantity = Math.round(this.quantity);
    if (this.quantity < 1) {
      this.quantity = 1;
    }
    if (this.quantity > this.product().stock) {
      this.quantity = this.product().stock;
    }
  }

  onAddToCart() {
    this.addToCart.emit({
      productId: this.product().id,
      quantity: this.quantity,
    });
  }
}
