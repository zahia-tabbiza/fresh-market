import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart';
import { ProductCart } from '../../models/user';
import { ProductService } from '../../services/products';
import { AuthService } from '../../services/auth';
import { Product } from '../../models/product';
import { ConfirmDelete } from '../../components/confirm-delete/confirm-delete';

@Component({
  selector: 'app-cart-display',
  imports: [ConfirmDelete],
  templateUrl: './cart-display.html',
  styleUrl: './cart-display.css',
})
export class CartDisplay {
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  cartService = inject(CartService);

  products = signal<Product[]>([]);
  errorMsg = signal('');

  itemToDelete = signal<string>('');
  ngOnInit() {
    this.productService.getProducts().subscribe((data) => this.products.set(data));
  }

  getProduct(id: string) {
    return this.products().find((p) => p.id === id);
  }

  getTotal() {
    let total = 0;
    for (const line of this.cartService.cart()) {
      const product = this.getProduct(line.productId);
      if (product) {
        total += product.price * line.quantity;
      }
    }
    return total;
  }

  async onUpdate(product: Product, input: HTMLInputElement) {
    try {
      await this.cartService.updateFromCart(
        this.authService.userId(),
        product.id,
        Math.round(Number(input.value)),
        product.stock,
      );
      this.errorMsg.set('');
    } catch (err: any) {
      this.errorMsg.set('Quantité invalide.');
    }
    const line = this.cartService.cart().find((l) => l.productId === product.id);
    if (line) {
      input.value = String(line.quantity);
    }
  }
  closeConfirm() {
    this.itemToDelete.set('');
  }
  openConfirm(id: string) {
    this.itemToDelete.set(id);
  }
  async onDelete() {
    try {
      await this.cartService.deleteFromCart(this.authService.userId(), this.itemToDelete());
      this.itemToDelete.set('');
    } catch (err: any) {
      this.errorMsg.set(err.message);
    }
  }
  euro(amount: number) {
    return amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
  }
}
