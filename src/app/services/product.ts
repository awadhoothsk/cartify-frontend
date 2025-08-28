import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 80000, image: 'assets/laptop.jpg' },
    { id: 2, name: 'Headphones', price: 2000, image: 'assets/headphones.jpg' },
    { id: 3, name: 'Keyboard', price: 1500, image: 'assets/keyboard.jpg' }
  ];

  getAll(): Product[] {
    return this.products;
  }
}
