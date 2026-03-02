import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductTableComponent } from './product-table.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA, ChangeDetectorRef } from '@angular/core';
import { Product } from '../../models/product.model';
import * as ProductsActions from '../../store/products.actions';
import { ReplaySubject } from 'rxjs';

describe('ProductTableComponent', () => {
  let component: ProductTableComponent;
  let fixture: ComponentFixture<ProductTableComponent>;
  let store: MockStore;
  let router: Router;
  let actions$: ReplaySubject<any>;

  const mockProducts: Product[] = [
    {
      id: 'test-1',
      name: 'Product 1',
      description: 'Description 1',
      logo: 'logo1.png',
      releaseDate: '2024-01-01',
      revisionDate: '2025-01-01'
    }
  ];

  beforeEach(async () => {
    actions$ = new ReplaySubject(1);

    await TestBed.configureTestingModule({
      declarations: [ProductTableComponent],
      providers: [
        provideMockStore({
          initialState: {
            products: {
              products: mockProducts,
              loading: false,
              error: null,
              pageSize: 5,
              currentPage: 1,
              searchTerm: ''
            }
          }
        }),
        provideMockActions(() => actions$),
        {
          provide: Router,
          useValue: { navigate: jasmine.createSpy('navigate') }
        },
        ChangeDetectorRef
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ProductTableComponent);
    component = fixture.componentInstance;
    component.products = mockProducts;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle dropdown', () => {
    const event = new Event('click');
    component.toggleDropdown('test-1', event, 0, 2);
    expect(component.openedDropdownId).toBe('test-1');
  });

  it('should navigate to edit product', () => {
    const event = new Event('click');
    component.onEdit(mockProducts[0], event);
    expect(router.navigate).toHaveBeenCalledWith(['/product', 'test-1']);
  });

  it('should open delete modal', () => {
    const event = new Event('click');
    component.onDelete(mockProducts[0], event);
    expect(component.showDeleteModal).toBe(true);
  });

  it('should dispatch delete action on confirm', () => {
    spyOn(store, 'dispatch');
    component.selectedProduct = mockProducts[0];
    component.onConfirmDelete();
    expect(store.dispatch).toHaveBeenCalled();
  });

  it('should emit page size change', () => {
    spyOn(component.pageSizeChange, 'emit');
    const event = { target: { value: '10' } } as any;
    component.onPageSizeChange(event);
    expect(component.pageSizeChange.emit).toHaveBeenCalledWith(10);
  });
});
