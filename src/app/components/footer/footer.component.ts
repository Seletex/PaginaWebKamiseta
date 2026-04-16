import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer>
      <p>&copy; 2026 SubliStore - Pasión por el Detalle e Innovación Textil</p>
      <a routerLink="/login" style="font-size: 0.7rem; margin-top: 1rem; opacity: 0.3; display: block;">Acceso Admin</a>
    </footer>
  `,
  styles: [`
    footer {
      padding: 4rem 5%;
      text-align: center;
      border-top: 1px solid var(--glass-border);
      color: var(--text-muted);
      font-size: 0.9rem;
    }
  `]
})
export class FooterComponent {}
