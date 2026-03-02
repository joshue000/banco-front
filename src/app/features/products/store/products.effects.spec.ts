import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { ProductsEffects } from './products.effects';
import { ProductsService } from '../services/product.service';
import * as ProductsActions from './products.actions';
import { Product } from '../models/product.model';

describe('ProductsEffects', () => {
  let actions$: Observable<any>;
  let effects: ProductsEffects;
  let service: jasmine.SpyObj<ProductsService>;

  const mockProduct: Product = {
    id: 'test-1',
    name: 'Test',
    description: 'Desc',
    logo: 'logo.png',
    releaseDate: '2024-01-01',
    revisionDate: '2025-01-01'
  };

  beforeEach(() => {
    const serviceSpy = jasmine.createSpyObj('ProductsService', [
      'getProducts',
      'createProduct',
      'updateProduct',
      'deleteProduct'
    ]);

    TestBed.configureTestingModule({
      providers: [
        ProductsEffects,
        provideMockActions(() => actions$),
        { provide: ProductsService, useValue: serviceSpy }
      ]
    });

    effects = TestBed.inject(ProductsEffects);
    service = TestBed.inject(ProductsService) as jasmine.SpyObj<ProductsService>;
  });

  describe('loadProducts$', () => {
    it('should return loadProductsSuccess on success', (done) => {
      const products = [mockProduct];
      service.getProducts.and.returnValue(of(products));
      actions$ = of(ProductsActions.loadProducts());

      effects.loadProducts$.subscribe(action => {
        expect(action).toEqual(ProductsActions.loadProductsSuccess({ products }));
        done();
      });
    });

    it('should return loadProductsFailure on error', (done) => {
      const error = 'Error';
      service.getProducts.and.returnValue(throwError(() => error));
      actions$ = of(ProductsActions.loadProducts());

      effects.loadProducts$.subscribe(action => {
        expect(action).toEqual(ProductsActions.loadProductsFailure({ error }));
        done();
      });
    });
  });

  describe('createProduct$', () => {
    it('should return createProductSuccess on success', (done) => {
      service.createProduct.and.returnValue(of(mockProduct));
      actions$ = of(ProductsActions.createProduct({ product: mockProduct }));

      effects.createProduct$.subscribe(action => {
        expect(action).toEqual(ProductsActions.createProductSuccess({ product: mockProduct }));
        done();
      });
    });

    it('should return createProductFailure on error', (done) => {
      const error = 'Error';
      service.createProduct.and.returnValue(throwError(() => error));
      actions$ = of(ProductsActions.createProduct({ product: mockProduct }));

      effects.createProduct$.subscribe(action => {
        expect(action).toEqual(ProductsActions.createProductFailure({ error }));
        done();
      });
    });
  });

  describe('updateProduct$', () => {
    it('should return updateProductSuccess on success', (done) => {
      service.updateProduct.and.returnValue(of(mockProduct));
      actions$ = of(ProductsActions.updateProduct({ product: mockProduct }));

      effects.updateProduct$.subscribe(action => {
        expect(action).toEqual(ProductsActions.updateProductSuccess({ product: mockProduct }));
        done();
      });
    });

    it('should return updateProductFailure on error', (done) => {
      const error = 'Error';
      service.updateProduct.and.returnValue(throwError(() => error));
      actions$ = of(ProductsActions.updateProduct({ product: mockProduct }));

      effects.updateProduct$.subscribe(action => {
        expect(action).toEqual(ProductsActions.updateProductFailure({ error }));
        done();
      });
    });
  });

  describe('deleteProduct$', () => {
    it('should return deleteProductSuccess on success', (done) => {
      service.deleteProduct.and.returnValue(of(void 0));
      actions$ = of(ProductsActions.deleteProduct({ id: 'test-1' }));

      effects.deleteProduct$.subscribe(action => {
        expect(action).toEqual(ProductsActions.deleteProductSuccess({ id: 'test-1' }));
        done();
      });
    });

    it('should return deleteProductFailure on error', (done) => {
      const error = 'Error';
      service.deleteProduct.and.returnValue(throwError(() => error));
      actions$ = of(ProductsActions.deleteProduct({ id: 'test-1' }));

      effects.deleteProduct$.subscribe(action => {
        expect(action).toEqual(ProductsActions.deleteProductFailure({ error }));
        done();
      });
    });
  });
});
