import { createReducer, on } from '@ngrx/store';
import * as ProductsActions from './products.actions';
import { initialState } from './products.state';

// [DP-REDUCER] Reducer Pattern - Pure function that produces new state based on actions
// [DP-IMMUTABLE] Immutability Pattern - Always returns new state objects
export const productsReducer = createReducer(
  initialState,

  on(ProductsActions.loadProducts, state => ({
    ...state,
    loading: true
  })),

  on(ProductsActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    loading: false,
    products
  })),

  on(ProductsActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductsActions.setPageSize, (state, { pageSize }) => ({
    ...state,
    pageSize,
    currentPage: 1
  })),

  on(ProductsActions.setCurrentPage, (state, { page }) => ({
    ...state,
    currentPage: page
  })),

  on(ProductsActions.createProduct, state => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(ProductsActions.createProductSuccess, (state, { product }) => ({
    ...state,
    loading: false,
    products: [...state.products, product]
  })),

  on(ProductsActions.createProductFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductsActions.updateProduct, state => ({
    ...state,
    loading: true,
    error: null
  })),

  on(ProductsActions.updateProductSuccess, (state, { product }) => ({
    ...state,
    loading: false,
    products: state.products.map(p => p.id === product.id ? product : p)
  })),

  on(ProductsActions.updateProductFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductsActions.deleteProduct, state => ({
    ...state,
    loading: true,
    error: null
  })),

  on(ProductsActions.deleteProductSuccess, (state, { id }) => ({
    ...state,
    loading: false,
    products: state.products.filter(p => p.id !== id)
  })),

  on(ProductsActions.deleteProductFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductsActions.setSearchTerm, (state, { searchTerm }) => ({
    ...state,
    searchTerm,
    currentPage: 1
  }))

);