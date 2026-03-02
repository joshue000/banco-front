import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { LoggingService } from 'src/app/core/services/logging.service';
import { ErrorHandlerService } from 'src/app/core/services/error-handler.service';
import { ProductMapper } from '../mappers/product.mapper';

import { environment } from '../../../environments/environment';
import { Product } from '../models/product.model';
import { ProductsResponseDto } from '../dto/products-response.dto';
import { ProductDto } from '../dto/product.dto';

// [DP-SINGLETON] Singleton Pattern - Single instance service
// [DP-REPOSITORY] Repository Pattern - Abstracts data access layer
@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private readonly apiUrl = `${environment.apiUrl}/products`;

  constructor(
    private http: HttpClient,
    private logging: LoggingService,
    private errorHandler: ErrorHandlerService
  ) {}

  getProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsResponseDto>(this.apiUrl)
      .pipe(
        map(response =>
          ProductMapper.fromDtoList(response.data),
        ),
        catchError(error => {
          const appError = this.errorHandler.handleHttpError(error);
          this.logging.error('Error loading products', appError);
          return throwError(() => appError);
        })
      );
  }

  createProduct(product: Product): Observable<Product> {
    const dto: ProductDto = ProductMapper.toDto(product);

    return this.http.post<ProductDto>(this.apiUrl, dto).pipe(
      map(response => ProductMapper.fromDto(response)),
      catchError(error => {
        const appError = this.errorHandler.handleHttpError(error);
        this.logging.error('Error creating product', appError);
        return throwError(() => appError);
      })
    );
  }

  updateProduct(product: Product): Observable<Product> {
    const dto: ProductDto = ProductMapper.toDto(product);

    return this.http.put<ProductDto>(`${this.apiUrl}/${product.id}`, dto).pipe(
      map(response => ProductMapper.fromDto(response)),
      catchError(error => {
        const appError = this.errorHandler.handleHttpError(error);
        this.logging.error('Error updating product', appError);
        return throwError(() => appError);
      })
    );
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        const appError = this.errorHandler.handleHttpError(error);
        console.error('Error deleting product', appError);
        return throwError(() => appError);
      })
    );
  }

  verifyProductExists(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verification/${id}`).pipe(
      catchError(error => {
        const appError = this.errorHandler.handleHttpError(error);
        this.logging.error('Error verifying product', appError);
        return throwError(() => appError);
      })
    );
  }
}