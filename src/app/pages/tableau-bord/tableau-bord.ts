import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category } from '../../models/category';
import { ProductService } from '../../services/products';
import { ConfirmDelete } from '../../components/confirm-delete/confirm-delete';

@Component({
  selector: 'app-tableau-bord',
  imports: [FormsModule, ConfirmDelete],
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

  categoryToDelete = signal<Category | null>(null);
  ngOnInit() {
    this.getCategories();
  }

  getCategories() {
    this.productService.getCategories().subscribe((data) => {
      this.categories.set(data);
    });
  }

  async addCategory() {
    const newCategory = {
      name: this.name,
      description: this.description,
    };
    try {
      const data = await this.productService.addCategory(newCategory);
      this.categories.set([...this.categories(), data]);
      this.successMsg.set(`Catégorie '${newCategory.name}' ajoutée avec succès.`);
      this.name = '';
      this.description = '';
      this.errorMsg.set('');
    } catch (err: any) {
      this.successMsg.set('');
      this.errorMsg.set(err.message);
    }
  }

  updateCategory(category: Category, name: string, description: string) {
    const updated = { ...category, name, description };
    this.productService.updateCategory(updated).subscribe((data) => {
      this.categories.set(this.categories().map((c) => (c.id === data.id ? data : c)));
      this.errorMsg.set('');
      this.successMsg.set('Catégorie modifiée avec succès!');
    });
  }

  openConfirm(category: Category) {
    this.categoryToDelete.set(category);
  }

  closeConfirm() {
    this.categoryToDelete.set(null);
  }
  async deleteCategory() {
    const category = this.categoryToDelete()!;
    try {
      await this.productService.deleteCategory(category);
      this.categories.set(this.categories().filter((c) => c.id !== category.id));
      this.errorMsg.set('');

      this.successMsg.set('Catégorie supprimée avec succès!');
    } catch (err: any) {
      this.successMsg.set('');
      this.errorMsg.set(err.message);
    }
    this.closeConfirm();
  }
}
