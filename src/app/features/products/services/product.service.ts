import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, map, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { Product } from '../models/product.model';
import { ProductsResponseDto } from '../dto/products-response.dto';
import { ProductMapper } from '../mappers/product.mapper';
import { ProductDto } from '../dto/product.dto';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private readonly apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsResponseDto>(this.apiUrl)
      .pipe(
        map(response =>
          ProductMapper.fromDtoList(response.data),
        ),
        catchError(error => {
          console.error('Error loading products', error);
          return throwError(() => error);
        })
      );
  }

  createProduct(product: Product): Observable<Product> {
    const dto: ProductDto = ProductMapper.toDto(product);

    return this.http.post<ProductDto>(this.apiUrl, dto).pipe(
      map(response => ProductMapper.fromDto(response)),
      catchError(error => {
        console.error('Error creating product', error);
        return throwError(() => error);
      })
    );
  }

  updateProduct(product: Product): Observable<Product> {
    const dto: ProductDto = ProductMapper.toDto(product);

    return this.http.put<ProductDto>(this.apiUrl + '/' + product.id, dto).pipe(
      map(response => ProductMapper.fromDto(response)),
      catchError(error => {
        console.error('Error updating product', error);
        return throwError(() => error);
      })
    );
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error('Error deleting product', error);
        return throwError(() => error);
      })
    );
  }

  verifyProductExists(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verification/${id}`).pipe(
      catchError(error => {
        console.error('Error verifying product', error);
        return throwError(() => error);
      })
    );
  }
}