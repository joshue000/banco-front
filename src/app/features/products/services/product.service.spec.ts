import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductsService } from './product.service';
import { Product } from '../models/product.model';

describe('ProductsService', () => {
  let service: ProductsService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:3002/bp/products';

  const mockProduct: Product = {
    id: 'test-1',
    name: 'Test Product',
    description: 'Test Description',
    logo: 'test-logo.png',
    releaseDate: '2024-01-01',
    revisionDate: '2025-01-01'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductsService]
    });
    service = TestBed.inject(ProductsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get products', (done) => {
    const mockResponse = { data: [mockProduct] };

    service.getProducts().subscribe(products => {
      expect(products.length).toBe(1);
      expect(products[0].id).toBe('test-1');
      done();
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should create product', (done) => {
    service.createProduct(mockProduct).subscribe(product => {
      expect(product.id).toBe('test-1');
      done();
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush(mockProduct);
  });

  it('should update product', (done) => {
    service.updateProduct(mockProduct).subscribe(product => {
      expect(product.id).toBe('test-1');
      done();
    });

    const req = httpMock.expectOne(`${apiUrl}/test-1`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockProduct);
  });

  it('should delete product', (done) => {
    service.deleteProduct('test-1').subscribe(() => {
      expect(true).toBe(true);
      done();
    });

    const req = httpMock.expectOne(`${apiUrl}/test-1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should verify product exists', (done) => {
    service.verifyProductExists('test-1').subscribe(exists => {
      expect(exists).toBe(true);
      done();
    });

    const req = httpMock.expectOne(`${apiUrl}/verification/test-1`);
    expect(req.request.method).toBe('GET');
    req.flush(true);
  });
});
