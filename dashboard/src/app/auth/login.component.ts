import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <input [(ngModel)]="email" placeholder="email" />
    <input [(ngModel)]="password" placeholder="password" type="password" />
    <button (click)="login()">Login</button>
  `,
})
export class LoginComponent {
  email = 'admin@test.com';
  password = 'admin123';

  constructor(private auth: AuthService) {}

  login() {
    this.auth.login(this.email, this.password);
  }
}