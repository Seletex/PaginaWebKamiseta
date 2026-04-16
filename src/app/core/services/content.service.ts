import { Injectable, signal } from '@angular/core';
import { ServiceItem, StepItem } from '../models/content.model';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  
  private readonly _services = signal<ServiceItem[]>([
    {
      id: 1,
      title: 'Impresión DTF',
      description: 'Transferencia directa a film con colores vibrantes y alta durabilidad en cualquier tela.',
      icon: '👕'
    },
    {
      id: 2,
      title: 'Sublimación',
      description: 'Personalización total para prendas claras y promocionales con calidad fotográfica.',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Diseño Exclusivo',
      description: 'Creamos tu arte desde cero para que tu marca destaque en el mercado.',
      icon: '✨'
    }
  ]);

  private readonly _steps = signal<StepItem[]>([
    { title: 'Elige tu Prenda', desc: 'Selecciona entre nuestro catálogo de textiles.' },
    { title: 'Sube tu Arte', desc: 'Envíanos tu diseño o trabajemos uno juntos.' },
    { title: 'Recibe y Viste', desc: 'Producción rápida y entrega a tu puerta.' }
  ]);

  getServices() {
    return this._services.asReadonly();
  }

  getSteps() {
    return this._steps.asReadonly();
  }
}
