import { Component, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { AuthService } from '../../services/auth';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  authService = inject(AuthService);
  product = input.required<Product>();
}
