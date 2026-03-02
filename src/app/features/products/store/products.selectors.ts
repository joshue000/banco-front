import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductsState } from './products.state';

// [DP-SELECTOR] Selector Pattern - Memoized state selectors for efficient state queries
// [DP-COMPOSITE] Composite Pattern - Selectors compose other selectors
export const selectProductsState = createFeatureSelector<ProductsState>('products');

export const selectProducts = createSelector(
  selectProductsState,
  state => state.products
);

export const selectLoading = createSelector(
  selectProductsState,
  state => state.loading
);

export const selectPageSize = createSelector(
  selectProductsState, 
  state => state.pageSize
);

export const selectCurrentPage = createSelector(
  selectProductsState, 
  state  => state.currentPage
);

export const selectSearchTerm = createSelector(
  selectProductsState,
  state => state.searchTerm
);

export const selectFilteredProducts = createSelector(
  selectProducts,
  selectSearchTerm,
  (products, searchTerm) => {
    if (!searchTerm) return products;
    const term = searchTerm.toLowerCase();
    return products.filter(product => 
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.id.toLowerCase().includes(term)
    );
  }
);

export const selectVisibleProducts = createSelector(
  selectFilteredProducts,
  selectPageSize,
  selectCurrentPage,
  (products, pageSize, currentPage) => {
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    return products.slice(start, end);
  }
);

export const selectTotalProducts = createSelector(
  selectFilteredProducts,
  products => products.length
);

export const selectTotalPages = createSelector(
  selectTotalProducts,
  selectPageSize,
  (total, pageSize) =>
    Math.ceil(total / pageSize)
);

export const selectProductsError = createSelector(
  selectProductsState,
  state => state.error
);

export const selectProductById = (id: string) => createSelector(
  selectProducts,
  products => products.find(product => product.id === id)
);