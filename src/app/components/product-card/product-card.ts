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
  // Auth service determines which elements to show to an admin/client
  authService = inject(AuthService);

  // Cart service allows a product to be added into the cart
  cartService = inject(CartService);

  // INPUT : All the product info is available to the component
  product = input.required<Product>();

  // MODALS SIGNAL---------------
  productDetail = signal<Product | null>(null);

  showLogin = signal(false);

  // MODALS FUNCTIONS -----
  // Closes Modal
  onCloseDetail() {
    this.productDetail.set(null);
  }
  // Allows modal to open with the product details charged
  onDetail() {
    this.productDetail.set(this.product());
  }

  // Closes prompt asking user to login
  closeLogin() {
    this.showLogin.set(false);
  }

  // Add item to cart
  async onAddToCart(item: ProductCart) {
    // If not auth, user is prompted to log in
    if (!this.authService.isAuthenticated()) {
      this.productDetail.set(null);
      this.showLogin.set(true);
      return;
    }
    // If logged in, we use:
    // The user's ID to put the product in the cart
    // The item (ProductID, Quantity)
    // The product's stock 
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
