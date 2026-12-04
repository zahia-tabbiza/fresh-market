import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  login = signal<boolean>(true);
  errorMsg = signal<string>('');

  switchLogin() {
    this.login.set(!this.login());
    this.errorMsg.set('');
  }
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  async onLogin() {
    const ok = await this.authService.login(this.email, this.password);
    if (ok) {
      this.router.navigate(['/']);
    } else {
      this.errorMsg.set('Email ou mot de passe incorrect');
    }
  }

  async onRegister() {
    if (this.password.length < 8) {
      this.errorMsg.set('Le mot de passe doit contenir au moins 8 caractères.');
    }
    try {
      await this.authService.addUser({
        firstName: this.firstName,
        lastName: this.lastName,
        email: this.email,
        password: this.password,
        role: 'client',
        cart: [],
      });
      this.router.navigate(['/']);
    } catch (err: any) {
      this.errorMsg.set(err.message);
    }
  }
}
