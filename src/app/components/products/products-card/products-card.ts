import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-product-card',
  templateUrl: './products-card.html',
  styleUrls: ['./products-card.scss']
})
export class ProductsCard {
  @Input() product: any; 

  addToCart() {
    console.log('Added to cart:', this.product.name);
  }
}