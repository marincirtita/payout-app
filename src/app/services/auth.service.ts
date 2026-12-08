import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' }) // [1]
export class AuthService {
  private readonly tokenKey = 'auth_token'; // [2]

  login(username: string): void {
    // TODO: store `token-${username}` under tokenKey
    localStorage.setItem(this.tokenKey, `token-${username}`);
  }

  logout(): void {
    // TODO: remove tokenKey
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    // [4]
    // TODO: return what is stored under tokenKey
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    // [5]
    // TODO: true if a token exists (call getToken, compare inline)
    return this.getToken() !== null;
  }
}
