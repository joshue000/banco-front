import { productsReducer } from './products.reducer';
import * as ProductsActions from './products.actions';
import { initialState, ProductsState } from './products.state';
import { Product } from '../models/product.model';

describe('ProductsReducer', () => {
  const mockProduct: Product = {
    id: 'test-1',
    name: 'Test',
    description: 'Desc',
    logo: 'logo.png',
    releaseDate: '2024-01-01',
    revisionDate: '2025-01-01'
  };

  it('should return initial state', () => {
    const action = { type: 'Unknown' };
    const state = productsReducer(undefined, action);
    expect(state).toBe(initialState);
  });

  it('should set loading on loadProducts', () => {
    const action = ProductsActions.loadProducts();
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(true);
  });

  it('should set products on loadProductsSuccess', () => {
    const products = [mockProduct];
    const action = ProductsActions.loadProductsSuccess({ products });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.products).toEqual(products);
  });

  it('should set error on loadProductsFailure', () => {
    const error = 'Error';
    const action = ProductsActions.loadProductsFailure({ error });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });

  it('should set pageSize and reset currentPage', () => {
    const action = ProductsActions.setPageSize({ pageSize: 10 });
    const state = productsReducer(initialState, action);
    expect(state.pageSize).toBe(10);
    expect(state.currentPage).toBe(1);
  });

  it('should set currentPage', () => {
    const action = ProductsActions.setCurrentPage({ page: 2 });
    const state = productsReducer(initialState, action);
    expect(state.currentPage).toBe(2);
  });

  it('should set loading on createProduct', () => {
    const action = ProductsActions.createProduct({ product: mockProduct });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should add product on createProductSuccess', () => {
    const action = ProductsActions.createProductSuccess({ product: mockProduct });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.products).toContain(mockProduct);
  });

  it('should set error on createProductFailure', () => {
    const error = 'Error';
    const action = ProductsActions.createProductFailure({ error });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });

  it('should set loading on updateProduct', () => {
    const action = ProductsActions.updateProduct({ product: mockProduct });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should update product on updateProductSuccess', () => {
    const stateWithProduct: ProductsState = { ...initialState, products: [mockProduct] };
    const updated = { ...mockProduct, name: 'Updated' };
    const action = ProductsActions.updateProductSuccess({ product: updated });
    const state = productsReducer(stateWithProduct, action);
    expect(state.loading).toBe(false);
    expect(state.products[0].name).toBe('Updated');
  });

  it('should set error on updateProductFailure', () => {
    const error = 'Error';
    const action = ProductsActions.updateProductFailure({ error });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });

  it('should set loading on deleteProduct', () => {
    const action = ProductsActions.deleteProduct({ id: 'test-1' });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should remove product on deleteProductSuccess', () => {
    const stateWithProduct: ProductsState = { ...initialState, products: [mockProduct] };
    const action = ProductsActions.deleteProductSuccess({ id: 'test-1' });
    const state = productsReducer(stateWithProduct, action);
    expect(state.loading).toBe(false);
    expect(state.products.length).toBe(0);
  });

  it('should set error on deleteProductFailure', () => {
    const error = 'Error';
    const action = ProductsActions.deleteProductFailure({ error });
    const state = productsReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });

  it('should set searchTerm and reset currentPage', () => {
    const action = ProductsActions.setSearchTerm({ searchTerm: 'test' });
    const state = productsReducer(initialState, action);
    expect(state.searchTerm).toBe('test');
    expect(state.currentPage).toBe(1);
  });
});
