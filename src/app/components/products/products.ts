import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from '../../model/products.model';
import { loadProducts } from '../../store/products/products.actions';
import { 
  selectAllProducts, 
  selectProductsLoading, 
  selectProductsError,
  selectProductsPagination
} from '../../store/products/products.selectors';
import { ProductsCard } from './products-card/products-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductsCard],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {
  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  // Pagination and filtering variables
  selectedCategory: string = '';
  currentPage: number = 1;
  totalPages: number = 0;
  totalProducts: number = 0;

  constructor(private store: Store) {
    this.products$ = this.store.select(selectAllProducts);
    this.loading$ = this.store.select(selectProductsLoading);
    this.error$ = this.store.select(selectProductsError);

    // Subscribe to pagination data
    this.store.select(selectProductsPagination).subscribe(pagination => {
      if (pagination) {
        this.totalProducts = pagination.total;
        this.currentPage = pagination.page;
        this.totalPages = pagination.pages;
      }
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.store.dispatch(loadProducts({ 
      page: this.currentPage, 
      category: this.selectedCategory 
    }));
  }

  onCategorySelect(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1;
    this.loadProducts();
  }

  onPageChange(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.currentPage = newPage;
      this.loadProducts();
    }
  }
}
