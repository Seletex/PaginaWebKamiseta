export interface Product {
  id: number;
  name: string;
  category: 'Ropa' | 'Gorras';
  subCategory: string; // Ej: Camiseta, Sudadera, Trucker, Plana
  fabric?: string; // Ej: Poliéster, Algodón, Dril
  price: number;
  imageUrl: string;
  description?: string;
}

export interface Category {
  id: number;
  name: string;
  types: string[]; // Subcategorías o tipos de tela
}
