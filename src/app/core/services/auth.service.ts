import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private readonly _isLoggedIn = signal(localStorage.getItem('isAdmin') === 'true');

  isLoggedIn = computed(() => this._isLoggedIn());

  login() {
    localStorage.setItem('isAdmin', 'true');
    this._isLoggedIn.set(true);
  }

  logout() {
    localStorage.removeItem('isAdmin');
    this._isLoggedIn.set(false);
  }

  // En el futuro, aquí iría la validación con el backend
}
