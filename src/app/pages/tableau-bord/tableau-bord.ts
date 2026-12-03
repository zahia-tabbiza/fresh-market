import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category } from '../../models/category';
import { ProductService } from '../../services/products';

@Component({
  selector: 'app-tableau-bord',
  imports: [FormsModule],
  templateUrl: './tableau-bord.html',
  styleUrl: './tableau-bord.css',
})
export class TableauBord {
  private productService = inject(ProductService);
  categories = signal<Category[]>([]);
  successMsg = signal('');
  errorMsg = signal('');

  name = '';
  description = '';

  ngOnInit() {
    this.getCategories();
  }

  getCategories() {
    this.productService.getCategories().subscribe((data) => {
      this.categories.set(data);
    });
  }

  addCategory() {
    const newCategory = {
      name: this.name,
      description: this.description,
    };
    this.productService.addCategory(newCategory).subscribe((data) => {
      this.categories.set([...this.categories(), data]);
      this.name = '';
      this.description = '';

      this.successMsg.set('Catégorie ajoutée avec succès!');
    });
  }

  updateCategory(category: Category, name: string, description: string) {
    const updated = { ...category, name, description };
    this.productService.updateCategory(updated).subscribe((data) => {
      this.categories.set(this.categories().map((c) => (c.id === data.id ? data : c)));
      this.errorMsg.set('');
      this.successMsg.set('Catégorie modifiée avec succès!');
    });
  }

  async deleteCategory(category: Category) {
    try {
      await this.productService.deleteCategory(category);
      this.categories.set(this.categories().filter((c) => c.id !== category.id));
      this.errorMsg.set('');

      this.successMsg.set('Catégorie supprimée avec succès!');
    } catch (err: any) {
      this.successMsg.set('');
      this.errorMsg.set(err.message);
    }
  }
}
