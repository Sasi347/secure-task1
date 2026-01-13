import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    this.http
      .post<any>('http://localhost:3000/auth/login', { email, password })
      .subscribe(r => localStorage.setItem('token', r.accessToken));
  }

  token() {
    return localStorage.getItem('token');
  }
}