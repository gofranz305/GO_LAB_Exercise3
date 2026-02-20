import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products = [
    { name: 'BMX Bike', price: 65000, available: true, image: 'assets/image/BMX.jpg' },
    { name: 'Mountain Bike', price: 120000, available: true, image: 'assets/image/mountain.jpg' },
    { name: 'Road Bike', price: 150000, available: false, image: 'assets/image/rb.jpg' }
  ];

  addToCart(product: any) {
    alert(product.name + ' added to cart!');
  }
}