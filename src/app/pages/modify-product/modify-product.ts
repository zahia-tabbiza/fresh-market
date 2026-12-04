import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/products';
import { Product } from '../../models/product';
import { ProductForm } from '../../components/product-form/product-form';

@Component({
  selector: 'app-modify-product',
  imports: [ProductForm],
  templateUrl: './modify-product.html',
  styleUrl: './modify-product.css',
})
export class ModifyProduct {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private router = inject(Router);

  id = this.route.snapshot.paramMap.get('id')!;
  product = signal<Product | null>(null);
  modify = input();
  unsavedChanges = false;
  ngOnInit() {
    this.getProduct();
  }
  getProduct() {
    this.productService.getProductById(this.id).subscribe((data) => this.product.set(data));
  }
  modifyProduct(product: Omit<Product, 'id'>) {
    this.productService.updateProduct(this.id, product).subscribe(() => {
      this.unsavedChanges = false;
      this.router.navigate(['/']);
    });
  }

  hasUnsavedChanges(): boolean {
    return this.unsavedChanges;
  }
}
