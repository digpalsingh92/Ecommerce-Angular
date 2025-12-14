import { createAction, props } from "@ngrx/store";
import { Product } from "../../model/products.model";

export const loadProducts = createAction(
    '[Products] Load Products',
    props<{ page?: number; category?: string }>()
)

export const loadProductsSuccess = createAction(
    '[Products] Load Products Success',
    props<{ 
        products: Product[];
        pagination: {
            total: number;
            page: number;
            pages: number;
        }
    }>()
)

export const loadProductsFailure = createAction(
    '[Products] Load Products Failure',
    props<{ error: any }>()
)
    