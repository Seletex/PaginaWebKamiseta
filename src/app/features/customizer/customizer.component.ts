import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Garment {
  name: string;
  basePrice: number;
  image: string;
}

@Component({
  selector: 'app-customizer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customizer.component.html',
  styleUrl: './customizer.component.scss'
})
export class CustomizerComponent {
  
  garments: Garment[] = [
    { name: 'Polo Blanco (Sublimación)', basePrice: 15000, image: 'https://cdn.pixabay.com/photo/2017/01/13/04/56/t-shirt-1976334_1280.png' },
    { name: 'Polo Negro (DTF)', basePrice: 18000, image: 'https://cdn.pixabay.com/photo/2016/12/06/09/31/blank-1886008_1280.png' },
    { name: 'Gorra Trucker', basePrice: 8000, image: 'https://cdn.pixabay.com/photo/2017/05/13/12/21/fashion-2309519_1280.png' }
  ];

  selectedGarment = signal<Garment>(this.garments[0]);
  printType = signal<'Sublimación' | 'DTF'>('Sublimación');
  
  // Dimensiones en cm
  width = signal(10);
  height = signal(10);
  
  // Precios por cm2 (COP)
  pricePerCm2 = computed(() => this.printType() === 'Sublimación' ? 50 : 80);
  
  printCost = computed(() => {
    return this.width() * this.height() * this.pricePerCm2();
  });

  totalPrice = computed(() => {
    return this.selectedGarment().basePrice + this.printCost();
  });

  userImage = signal<string | null>(null);

  onImageUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => this.userImage.set(e.target.result);
      reader.readAsDataURL(file);
    }
  }

  selectGarment(garment: Garment) {
    this.selectedGarment.set(garment);
    // Cambiar automáticamente el tipo de impresión según la prenda
    if (garment.name.includes('Negro')) {
      this.printType.set('DTF');
    } else {
      this.printType.set('Sublimación');
    }
  }
}
