import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {
  private productService = inject(ProductService);
  private fb = inject(FormBuilder);

  products = this.productService.getProducts();
  
  productForm = this.fb.group({
    id: [0],
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['Ropa', Validators.required],
    subCategory: ['', Validators.required],
    fabric: [''],
    imageUrl: ['assets/hero.png'],
    description: ['']
  });

  isEditing = signal(false);
  selectedFile: File | null = null;

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onSubmit() {
    if (this.productForm.valid) {
      if (this.selectedFile) {
        // Primero subimos la imagen
        this.productService.uploadImage(this.selectedFile).subscribe(response => {
          this.saveProduct(response.imageUrl);
        });
      } else {
        this.saveProduct();
      }
    }
  }

  private saveProduct(imageUrl?: string) {
    const productData = this.productForm.getRawValue() as Product;
    if (imageUrl) productData.imageUrl = imageUrl;

    if (this.isEditing()) {
      this.productService.updateProduct(productData);
    } else {
      const currentProducts = this.products() as Product[];
      const newId = Math.max(...currentProducts.map((p: Product) => p.id), 0) + 1;
      this.productService.addProduct({ ...productData, id: newId });
    }
    this.resetForm();
  }

  editProduct(product: Product) {
    this.isEditing.set(true);
    this.productForm.patchValue(product);
  }

  deleteProduct(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productService.deleteProduct(id);
    }
  }

  resetForm() {
    this.isEditing.set(false);
    this.selectedFile = null;
    this.productForm.reset({
      id: 0,
      price: 0,
      category: 'Ropa',
      imageUrl: 'assets/hero.png'
    });
  }
}
