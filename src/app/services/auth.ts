import { inject, Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { CartService } from './cart';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isAuthenticated = signal(false);
  role = signal<string>('');
  userId = signal<string>('');
  private http = inject(HttpClient);
  private cartService = inject(CartService);

  private apiUrl = 'http://localhost:3000/users';

  async addUser(newUser: Omit<User, 'id'>) {
    const listAcc = await firstValueFrom(this.http.get<User[]>(this.apiUrl));

    if (listAcc.some((u) => u.email === newUser.email)) {
      throw new Error('Email already used');
    }
    const userAdded = await firstValueFrom(this.http.post<User>(this.apiUrl, newUser));
    this.userId.set(userAdded.id);
    this.isAuthenticated.set(true);
    this.role.set('client');
    return userAdded;
  }

  async login(email: string, password: string): Promise<boolean> {
    const listAcc = await firstValueFrom(this.http.get<User[]>(this.apiUrl));
    const user = listAcc.find((u) => u.email === email && u.password === password);
    if (user) {
      this.isAuthenticated.set(true);
      this.userId.set(user.id);
      this.cartService.cart.set(user.cart);
      this.role.set(user.role);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticated.set(false);
    this.role.set('');
    this.cartService.cart.set([]);
  }
}
