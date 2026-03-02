import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListPageComponent } from './product-list-page.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import * as ProductsActions from '../../store/products.actions';

describe('ProductListPageComponent', () => {
  let component: ProductListPageComponent;
  let fixture: ComponentFixture<ProductListPageComponent>;
  let store: MockStore;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductListPageComponent],
      providers: [
        provideMockStore({
          initialState: {
            products: {
              products: [],
              loading: false,
              error: null,
              pageSize: 5,
              currentPage: 1,
              searchTerm: ''
            }
          }
        }),
        {
          provide: Router,
          useValue: { navigate: jasmine.createSpy('navigate') }
        }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ProductListPageComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadProducts on init', () => {
    spyOn(store, 'dispatch');
    component.ngOnInit();
    expect(store.dispatch).toHaveBeenCalledWith(ProductsActions.loadProducts());
  });

  it('should dispatch setPageSize action', () => {
    spyOn(store, 'dispatch');
    component.changePageSize(10);
    expect(store.dispatch).toHaveBeenCalledWith(
      ProductsActions.setPageSize({ pageSize: 10 })
    );
  });

  it('should dispatch setCurrentPage action', () => {
    spyOn(store, 'dispatch');
    component.changePage(2);
    expect(store.dispatch).toHaveBeenCalledWith(
      ProductsActions.setCurrentPage({ page: 2 })
    );
  });

  it('should navigate to product form', () => {
    component.goToProductForm();
    expect(router.navigate).toHaveBeenCalledWith(['/product']);
  });

  it('should dispatch setSearchTerm action', () => {
    spyOn(store, 'dispatch');
    component.onSearchChange('test search');
    expect(store.dispatch).toHaveBeenCalledWith(
      ProductsActions.setSearchTerm({ searchTerm: 'test search' })
    );
  });
});
