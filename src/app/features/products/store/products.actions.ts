import { createAction, props } from '@ngrx/store';
import { Product } from '../models/product.model';

export const loadProducts = createAction('[Products] Load Products');

export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: Product[] }>()
);

export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: any }>()
);

export const setPageSize = createAction(
  '[Products] Set Page Size',
  props<{ pageSize: number }>()
);

export const setCurrentPage = createAction(
  '[Products] Set Current Page',
  props<{ page: number }>()
);

export const createProduct = createAction(
  '[Product Form] Create Product',
  props<{ product: Product }>()
);

export const createProductSuccess = createAction(
  '[Product API] Create Product Success',
  props<{ product: Product }>()
);

export const createProductFailure = createAction(
  '[Product API] Create Product Failure',
  props<{ error: any }>()
);

export const updateProduct = createAction(
  '[Product Form] Update Product',
  props<{ product: Product }>()
);

export const updateProductSuccess = createAction(
  '[Product API] Update Product Success',
  props<{ product: Product }>()
);

export const updateProductFailure = createAction(
  '[Product API] Update Product Failure',
  props<{ error: any }>()
);

export const deleteProduct = createAction(
  '[Product Table] Delete Product',
  props<{ id: string }>()
);

export const deleteProductSuccess = createAction(
  '[Product API] Delete Product Success',
  props<{ id: string }>()
);

export const deleteProductFailure = createAction(
  '[Product API] Delete Product Failure',
  props<{ error: any }>()
);

export const setSearchTerm = createAction(
  '[Product List] Set Search Term',
  props<{ searchTerm: string }>()
);

export const verifyAndCreateProduct = createAction(
  '[Product Form] Verify And Create Product',
  props<{ product: Product }>()
);
