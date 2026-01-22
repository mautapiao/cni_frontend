import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

export interface AuthUser {
  id: number;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _token = signal<string | null>(localStorage.getItem('token'));
  private _user = signal<AuthUser | null>(
    localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user')!)
      : null
  );

  isLoggedIn = computed(() => !!this._token());
  user = computed(() => this._user());

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // LOGIN backend 
  login(email: string, password: string) {
    return this.http.post<{ token: string; user: AuthUser }>(
      '/auth/login',
      { email, password }
    );
  }

  // Guardar sesion
  setSession(token: string, user: AuthUser) {
    this._token.set(token);
    this._user.set(user);

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  // Para el interceptor
  getToken(): string | null {
    return this._token();
  }

  // LOGOUT
  logout() {
    this._token.set(null);
    this._user.set(null);

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    this.router.navigateByUrl('/login');
  }
}