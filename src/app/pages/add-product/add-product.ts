import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/products';
import { Product } from '../../models/product';
import { ProductForm } from '../../components/product-form/product-form';

@Component({
  selector: 'app-add-product',
  imports: [ProductForm],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct {
  private productService = inject(ProductService);
  private router = inject(Router);
  unsavedChanges = false;
  addProduct(product: Omit<Product, 'id'>) {
    this.productService.addProduct(product).subscribe(() => {
      this.unsavedChanges = false;
      this.router.navigate(['/']);
    });
  }
  hasUnsavedChanges(): boolean {
    return this.unsavedChanges;
  }
}
