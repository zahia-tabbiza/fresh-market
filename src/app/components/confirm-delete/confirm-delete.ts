import { Component, output } from '@angular/core';

@Component({
  selector: 'app-confirm-delete',
  imports: [],
  templateUrl: './confirm-delete.html',
  styleUrl: './confirm-delete.css',
})
export class ConfirmDelete {
  // OUTPUT--------------
  close = output<void>();
  delete = output<void>();

  // Closes the Modal on click
  closeModify() {
    this.close.emit();
  }

  
  // Confirms the deletion of the item
  confirm() {
    this.delete.emit();
  }
}
