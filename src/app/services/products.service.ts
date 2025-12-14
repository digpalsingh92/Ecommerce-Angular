import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Product } from '../model/products.model';

export interface ProductsResponse {
  success: boolean;
  products: Product[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}
  getAllProducts(page=1, limit=10, keyword='', category=''): Observable<ProductsResponse> {
    let params: any = { page, limit };
    
    if (keyword) params.keyword = keyword;
    if (category) params.category = category;
    return this.http.get<ProductsResponse>(this.apiUrl, { params });
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<{ success: boolean; product: Product }>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.product)
    );
  }
}