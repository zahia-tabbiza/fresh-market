import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
import { CartService } from '../services/cart';
import { LoginRequired } from '../components/login-required/login-required';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,LoginRequired],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  authService = inject(AuthService);
  cartService = inject(CartService);
  private router = inject(Router);
  showLogin = signal(false);
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  redirectCart() {
    if (!this.authService.isAuthenticated()) {
      this.showLogin.set(true);
      return;
    }
    this.router.navigate(['/cart']);
  }
  closeLogin() {
    this.showLogin.set(false);
  }
}
