import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-sidebar.html',
  styleUrls: ['./cart-sidebar.css']
})
export class CartSidebarComponent {
  items = [
    { name: 'Product 1', price: 100, qty: 1 },
    { name: 'Product 2', price: 200, qty: 2 }
  ];
}
