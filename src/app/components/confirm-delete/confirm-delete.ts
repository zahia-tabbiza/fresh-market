import { Component, output } from '@angular/core';

@Component({
  selector: 'app-confirm-delete',
  imports: [],
  templateUrl: './confirm-delete.html',
  styleUrl: './confirm-delete.css',
})
export class ConfirmDelete {
  close = output<void>();
  delete = output<void>();

  closeModify() {
    this.close.emit();
  }

  confirm() {
    this.delete.emit();
  }
}
