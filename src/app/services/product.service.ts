import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from 'src/environment';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {

    return this.http.get<Product[]>(
      `${environment.apiUrl}/products`
    );

  }

  getProduct(id:number): Observable<Product>{

    return this.http.get<Product>(
      `${environment.apiUrl}/products/${id}`
    );

  }

  getCategories(): Observable<string[]>{

    return this.http.get<string[]>(
      `${environment.apiUrl}/products/categories`
    );

  }

  getCategory(category:string): Observable<Product[]>{

    return this.http.get<Product[]>(
      `${environment.apiUrl}/products/category/${category}`
    );

  }
  getRelatedProducts(category: string) {
    return this.http.get<Product[]>(
      `${environment.apiUrl}/products/category/${category}`
    );
  }
}