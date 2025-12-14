import { createReducer, on } from "@ngrx/store";
import { loadProducts, loadProductsSuccess, loadProductsFailure } from "./products.actions";
import { Product } from "../../model/products.model";

export interface ProductsState {
    products: Product[];
    loading: boolean;
    error: any;
    pagination: {
        total: number;
        page: number;
        pages: number;
    } | null;
}

export const initialState: ProductsState = {
    products: [],
    loading: false,
    error: null,
    pagination: null
};

export const productsReducer = createReducer(
    initialState,
    on(loadProducts, (state) => ({ 
        ...state, 
        loading: true, 
        error: null 
    })),
    on(loadProductsSuccess, (state, { products, pagination }) => ({ 
        ...state, 
        products,
        pagination,
        loading: false 
    })),
    on(loadProductsFailure, (state, { error }) => ({ 
        ...state, 
        error, 
        loading: false 
    }))
);