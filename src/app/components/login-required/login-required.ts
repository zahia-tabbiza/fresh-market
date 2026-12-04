import { Component, inject, output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-required',
  imports: [RouterLink],
  templateUrl: './login-required.html',
  styleUrl: './login-required.css',
})
export class LoginRequired {
  private router = inject(Router);
  close = output<void>();

  onClose() {
    this.close.emit();
  }

  navigateLogin() {
    this.close.emit();
    this.router.navigate(['/login']);
  }
}
