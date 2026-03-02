import * as fromSelectors from './products.selectors';
import { ProductsState } from './products.state';
import { Product } from '../models/product.model';

describe('Products Selectors', () => {
  const mockProducts: Product[] = [
    { id: '1', name: 'Product A', description: 'Desc A', logo: 'a.png', releaseDate: '2024-01-01', revisionDate: '2025-01-01' },
    { id: '2', name: 'Product B', description: 'Desc B', logo: 'b.png', releaseDate: '2024-02-01', revisionDate: '2025-02-01' }
  ];

  const mockState: ProductsState = {
    products: mockProducts,
    loading: false,
    error: null,
    pageSize: 5,
    currentPage: 1,
    searchTerm: ''
  };

  it('should select products', () => {
    const result = fromSelectors.selectProducts.projector(mockState);
    expect(result).toEqual(mockProducts);
  });

  it('should select loading', () => {
    const result = fromSelectors.selectLoading.projector(mockState);
    expect(result).toBe(false);
  });

  it('should select pageSize', () => {
    const result = fromSelectors.selectPageSize.projector(mockState);
    expect(result).toBe(5);
  });

  it('should select currentPage', () => {
    const result = fromSelectors.selectCurrentPage.projector(mockState);
    expect(result).toBe(1);
  });

  it('should select searchTerm', () => {
    const result = fromSelectors.selectSearchTerm.projector(mockState);
    expect(result).toBe('');
  });

  it('should select filtered products without search term', () => {
    const result = fromSelectors.selectFilteredProducts.projector(mockProducts, '');
    expect(result).toEqual(mockProducts);
  });

  it('should select filtered products with search term', () => {
    const result = fromSelectors.selectFilteredProducts.projector(mockProducts, 'Product A');
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('1');
  });

  it('should select visible products', () => {
    const result = fromSelectors.selectVisibleProducts.projector(mockProducts, 5, 1);
    expect(result).toEqual(mockProducts);
  });

  it('should select total products', () => {
    const result = fromSelectors.selectTotalProducts.projector(mockProducts);
    expect(result).toBe(2);
  });

  it('should select total pages', () => {
    const result = fromSelectors.selectTotalPages.projector(10, 5);
    expect(result).toBe(2);
  });

  it('should select error', () => {
    const result = fromSelectors.selectProductsError.projector(mockState);
    expect(result).toBe(null);
  });

  it('should select product by id', () => {
    const selector = fromSelectors.selectProductById('1');
    const result = selector.projector(mockProducts);
    expect(result?.id).toBe('1');
  });
});
