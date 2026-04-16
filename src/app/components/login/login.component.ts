import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private router = inject(Router);
  
  credentials = {
    username: '',
    password: ''
  };

  errorMessage = signal('');

  login() {
    // Demo: Usuario 'admin' Contraseña '1234'
    if (this.credentials.username === 'admin' && this.credentials.password === '1234') {
      localStorage.setItem('isAdmin', 'true');
      this.router.navigate(['/admin']);
    } else {
      this.errorMessage.set('Credenciales incorrectas');
    }
  }
}
