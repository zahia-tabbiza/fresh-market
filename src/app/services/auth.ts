import { inject, Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isAuthenticated = signal(false);
  role = signal<string>('');
  cart = signal<string[]>([]);
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/users';

  async addUser(newUser: Omit<User, 'id'>) {
    const listAcc = await firstValueFrom(this.http.get<User[]>(this.apiUrl));

    if (listAcc.some((u) => u.email === newUser.email)) {
      throw new Error('Email already used');
    }
    this.isAuthenticated.set(true);
    this.role.set('client');
    return firstValueFrom(this.http.post<User>(this.apiUrl, newUser));
  }

  async login(email: string, password: string): Promise<boolean> {
    const listAcc = await firstValueFrom(this.http.get<User[]>(this.apiUrl));
    const user = listAcc.filter((u) => u.email === email && u.password === password);
    if (user) {
      this.isAuthenticated.set(true);
      this.cart.set(user[0].cart);
      this.role.set(user[0].role);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticated.set(false);
    this.role.set('');
    this.cart.set([]);
  }
}
