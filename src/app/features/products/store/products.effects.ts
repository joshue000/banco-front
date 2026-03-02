// products.effects.ts

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable } from '@angular/core';
import { ProductsService } from '../services/product.service';
import * as ProductsActions from './products.actions';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';

// [DP-OBSERVER] Observer Pattern - NgRx Effects listen to actions and trigger side effects
// [DP-COMMAND] Command Pattern - Actions represent commands that trigger effects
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

  verifyAndCreateProduct$ = createEffect(() => 
    this.actions$.pipe(
      ofType(ProductsActions.verifyAndCreateProduct),
      switchMap(action => 
        this.productsService.verifyProductExists(action.product.id).pipe(
          switchMap(exists => {
            if (exists) {
              return of(ProductsActions.createProductFailure({ 
                error: { message: 'El ID ya existe', code: 'DUPLICATE_ID' }
              }));
            }
            return this.productsService.createProduct(action.product).pipe(
              map(product => ProductsActions.createProductSuccess({ product })),
              catchError(error => of(ProductsActions.createProductFailure({ error })))
            );
          }),
          catchError(error => of(ProductsActions.createProductFailure({ error })))
        )
      )
    )
  );
}