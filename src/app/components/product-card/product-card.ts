import { Component, inject, input, output, signal } from '@angular/core';
import { Product } from '../../models/product';
import { AuthService } from '../../services/auth';
import { RouterLink } from '@angular/router';
import { DetailCard } from '../detail-card/detail-card';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, DetailCard],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  authService = inject(AuthService);
  productDetail = signal<Product | null>(null);
  product = input.required<Product>();

  onDetail() {
    console.log('done');
    this.productDetail.set(this.product());
  }

  onCloseDetail() {
    this.productDetail.set(null);
  }
}
