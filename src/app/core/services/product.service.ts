import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/products';
  
  private readonly _products = signal<Product[]>([]);

  constructor() {
    this.loadProducts();
  }

  getProducts() {
    return this._products.asReadonly();
  }

  uploadImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<{ imageUrl: string }>('http://localhost:3000/api/upload', formData);
  }

  loadProducts() {
    this.http.get<Product[]>(this.apiUrl).subscribe(data => {
      this._products.set(data);
    }, error => {
      console.warn('Usando datos locales (Backend no detectado)');
      // Fallback local
      this._products.set([
        {
          id: 1,
          name: 'Camiseta Premium (Local Mock)',
          category: 'Ropa',
          subCategory: 'Camiseta',
          price: 25000,
          imageUrl: 'assets/hero.png'
        }
      ]);
    });
  }

  addProduct(product: Product) {
    this.http.post<Product>(this.apiUrl, product).pipe(
      tap(() => this.loadProducts())
    ).subscribe();
  }

  // Métodos de Delete / Update seguirían la misma lógica con this.http.delete/put
  deleteProduct(id: number) {
    this._products.update(current => current.filter(p => p.id !== id));
    // En producción: this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => this.loadProducts());
  }

  updateProduct(updatedProduct: Product) {
    this._products.update(current => 
      current.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  }
}
