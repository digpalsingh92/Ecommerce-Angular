import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { ProductsService } from '../../services/products.service';
import { 
  loadProducts, 
  loadProductsSuccess, 
  loadProductsFailure 
} from './products.actions';

@Injectable()
export class ProductsEffects {
  private actions$ = inject(Actions);
  private productsService = inject(ProductsService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      switchMap((action) =>
        this.productsService.getAllProducts(action.page || 1, 10, '', action.category || '').pipe(
          map((response) => loadProductsSuccess({ 
            products: response.products,
            pagination: response.pagination
          })),
          catchError((error) => of(loadProductsFailure({ error: error.message || 'Failed to load products' })))
        )
      )
    )
  );
}
