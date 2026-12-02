import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/products';
import { Category } from '../../models/category';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  imports: [FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct {
  private productService = inject(ProductService);
  private router = inject(Router)
  categories = signal<Category[]>([]);
  imagePreload = signal<string>('');

  name = '';
  description = '';
  price = 0;
  unit = '';
  category = '';
  stock = 0;
  image = '';

  ngOnInit() {
    this.getCategories();
  }

  getCategories() {
    this.productService.getCategories().subscribe((data) => this.categories.set(data));
  }
  addProduct() {
    const product = {
      name: this.name,
      description: this.description,
      price: this.price,
      unit: this.unit,
      category: this.category,
      stock: this.stock,
      image: this.image,
    };
    this.productService.addProduct(product).subscribe(data =>{
      console.log("Produit ajouté : ", data)
      this.router.navigate(['/'])
    })
  }
}
