import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/products';
import { Category } from '../../models/category';
import { Product } from '../../models/product';
import { Router } from '@angular/router';
import { ConfirmDelete } from '../confirm-delete/confirm-delete';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule, ConfirmDelete],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  private productService = inject(ProductService);
  private router = inject(Router);
  product = input<Product | null>(null);
  submitted = output<Omit<Product, 'id'>>();

  categories = signal<Category[]>([]);
  imagePreload = signal<string>('');

  confirmDelete = signal<string>('');
  name = '';
  description = '';
  price = 0;
  unit = '';
  category = '';
  stock = 0;
  image = '';

  ngOnInit() {
    this.getCategories();
    const p = this.product();
    if (p) {
      this.name = p.name;
      this.description = p.description;
      this.price = p.price;
      this.unit = p.unit;
      this.category = p.category;
      this.stock = p.stock;
      this.image = p.image;
      this.imagePreload.set(p.image);
    }
  }
  getCategories() {
    this.productService.getCategories().subscribe((data) => this.categories.set(data));
  }
  onSubmit() {
    this.submitted.emit({
      name: this.name,
      description: this.description,
      price: this.price,
      unit: this.unit,
      category: this.category,
      stock: this.stock,
      image: this.image,
    });
  }

  openConfirm(id: string) {
    this.confirmDelete.set(id);
  }
  onDelete() {
    this.productService.deleteProduct(this.product()!.id).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
  closeConfirm() {
    this.confirmDelete.set('');
  }
}
