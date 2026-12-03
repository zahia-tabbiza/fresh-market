import { Component, inject, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { AuthService } from '../../services/auth';
import { RouterLink } from '@angular/router';
import { DetailCard } from '../detail-card/detail-card';
import { CartService } from '../../services/cart';
import { ProductCart } from '../../models/user';
import { LoginRequired } from '../login-required/login-required';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, DetailCard, LoginRequired],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  authService = inject(AuthService);
  cartService = inject(CartService);
  productDetail = signal<Product | null>(null);
  product = input.required<Product>();

  showLogin = signal(false);
  onDetail() {
    this.productDetail.set(this.product());
  }

  onCloseDetail() {
    this.productDetail.set(null);
  }

  closeLogin() {
    this.showLogin.set(false);
  }

  async onAddToCart(item: ProductCart) {
    if (!this.authService.isAuthenticated()) {
      this.productDetail.set(null);
      this.showLogin.set(true);
      return;
    }
    try {
      await this.cartService.addProductToCart(
        this.authService.userId(),
        item,
        this.product().stock,
      );
      this.productDetail.set(null);
    } catch (err: any) {
      console.log(err.message);
    }
  }
}
