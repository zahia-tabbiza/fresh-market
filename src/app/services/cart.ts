import { inject, Injectable, signal } from '@angular/core';
import { ProductCart, User } from '../models/user';
import { AuthService } from './auth';
import { HttpClient } from '@angular/common/http';
import { first, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/users';
  cart = signal<ProductCart[]>([]);

  // Add new item in cart
  async addProductToCart(userId: string, product: ProductCart, stock: number) {
    if (!userId || !product) {
      throw new Error("Impossible d'ajouter ce produit au panier.");
    }

    const newCart = [...this.cart()];
    const itemInCart = newCart.find((p) => p.productId === product.productId);

    if (itemInCart) {
      if (product.quantity + itemInCart.quantity > stock) {
        itemInCart.quantity = stock;
      } else {
        itemInCart.quantity += product.quantity;
      }
    } else {
      newCart.push(product);
    }

    await firstValueFrom(this.http.patch(`${this.apiUrl}/${userId}`, { cart: newCart }));
    this.cart.set(newCart);
  }

  // Updates the quantity
  // Updates the quantity
  async updateFromCart(userId: string, productId: string, newQuantity: number, stock: number) {
    if (!userId || !productId || newQuantity < 1) {
      throw new Error('Impossible de modifier ce produit au panier.');
    }

    const newCart = [...this.cart()];
    const itemInCart = newCart.find((p) => p.productId === productId);

    if (!itemInCart) {
      throw new Error('Impossible de modifier ce produit au panier.');
    }

    if (newQuantity > stock) {
      itemInCart.quantity = stock;
    } else {
      itemInCart.quantity = newQuantity;
    }

    await firstValueFrom(this.http.patch(`${this.apiUrl}/${userId}`, { cart: newCart }));
    this.cart.set(newCart);
  }

  // Deletes item from cart
  async deleteFromCart(userId: string, productId: string) {
    if (!userId || !productId) {
      throw new Error('Impossible de supprimer ce produit au panier.');
    }
    let newCart = [...this.cart()];
    const itemInCart = newCart.find((p) => p.productId === productId);
    if (itemInCart) {
      newCart = this.cart().filter((p) => p.productId !== productId);
    } else {
      throw new Error('Impossible de supprimer ce produit au panier.');
    }
    await firstValueFrom(this.http.patch(`${this.apiUrl}/${userId}`, { cart: newCart }));
    this.cart.set(newCart);
  }
}
