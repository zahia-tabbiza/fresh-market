import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  login = signal<boolean>(true);
  errorMsg = signal<string>('');
  switchLogin() {
    this.login.set(!this.login());
    this.errorMsg.set('');
  }
}
