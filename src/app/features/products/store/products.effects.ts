// products.effects.ts

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable } from '@angular/core';
import { ProductsService } from '../services/product.service';
import * as ProductsActions from './products.actions';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';

@Injectable()
export class ProductsEffects {

  constructor(
    private actions$: Actions,
    private productsService: ProductsService
  ) {}

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProducts),
      mergeMap(() =>
        this.productsService.getProducts().pipe(
          map(products =>
            ProductsActions.loadProductsSuccess({ products })
          ),
          catchError(error =>
            of(ProductsActions.loadProductsFailure({ error }))
          )
        )
      )
    )
  );

  createProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.createProduct),
      switchMap(action =>
        this.productsService.createProduct(action.product).pipe(
          map(product => ProductsActions.createProductSuccess({ product })),
          catchError(error => of(ProductsActions.createProductFailure({ error })))
        )
      )
    )
  );

  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.updateProduct),
      switchMap(action =>
        this.productsService.updateProduct(action.product).pipe(
          map(product => ProductsActions.updateProductSuccess({ product })),
          catchError(error => of(ProductsActions.updateProductFailure({ error })))
        )
      )
    )
  );

  deleteProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.deleteProduct),
      switchMap(action =>
        this.productsService.deleteProduct(action.id).pipe(
          map(() => ProductsActions.deleteProductSuccess({ id: action.id })),
          catchError(error => of(ProductsActions.deleteProductFailure({ error })))
        )
      )
    )
  );
}