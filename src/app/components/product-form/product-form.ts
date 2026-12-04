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
  
  // Inject
  private productService = inject(ProductService);
  private router = inject(Router);

  // INPUT-OUTPUT--------------

  // Product input if "Modify"
  product = input<Product | null>(null);
  // Submit the fields
  submitted = output<Omit<Product, 'id'>>();
  // If the form changed, trigger.
  hasChanges = output<boolean>();

  // SIGNALS-------------------

  // List of categories charged from DB
  categories = signal<Category[]>([]);

  // Shows image as link is typed into the input
  imagePreload = signal<string>('');

  confirmDelete = signal<string>('');

  // Form init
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

    // If product => Form as Modify and charging the data into the input fields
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

  // Modal confirm Delete
  openConfirm(id: string) {
    this.confirmDelete.set(id);
  }
  closeConfirm() {
    this.confirmDelete.set('');
  }
  onDelete() {
    this.productService.deleteProduct(this.product()!.id).subscribe(() => {
      this.router.navigate(['/']);
    });
  }

  // Guard Unsaved Changes
  hasUnsavedChanges(): boolean {
    return (
      this.name !== '' ||
      this.description !== '' ||
      this.price !== 0 ||
      this.unit !== '' ||
      this.category !== '' ||
      this.stock !== 0 ||
      this.image !== ''
    );
  }
  checkChanges() {
    this.hasChanges.emit(this.hasUnsavedChanges());
  }
}
