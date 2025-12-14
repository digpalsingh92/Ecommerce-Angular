import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../model/products.model';

@Component({
  imports: [CommonModule],
  selector: 'app-product-card',
  templateUrl: './products-card.html',
  styleUrls: ['./products-card.scss']
})
export class ProductsCard {
  @Input() product!: Product;

  addToCart() {
    console.log('Added to cart:', this.product.title);
  }

  onImageError(event: any) {
    event.target.src = 'assets/placeholder.jpg';
  }
}