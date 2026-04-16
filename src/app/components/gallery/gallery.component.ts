import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  private productService = inject(ProductService);
  
  categories = ['Todos', 'Ropa', 'Gorras'];
  selectedCategory = signal('Todos');

  products = computed(() => {
    const category = this.selectedCategory();
    const allProducts = this.productService.getProducts()();
    if (category === 'Todos') return allProducts;
    return allProducts.filter(p => p.category === category);
  });

  setCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
