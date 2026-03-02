import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductFormComponent } from './product-form.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { NO_ERRORS_SCHEMA, ChangeDetectorRef } from '@angular/core';
import { of, ReplaySubject } from 'rxjs';
import { ProductsService } from '../../services/product.service';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let store: MockStore;
  let productsService: jasmine.SpyObj<ProductsService>;
  let actions$: ReplaySubject<any>;

  beforeEach(async () => {
    const productsServiceSpy = jasmine.createSpyObj('ProductsService', ['verifyProductExists']);
    actions$ = new ReplaySubject(1);

    await TestBed.configureTestingModule({
      declarations: [ProductFormComponent],
      imports: [ReactiveFormsModule],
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
        provideMockActions(() => actions$),
        {
          provide: Router,
          useValue: { navigate: jasmine.createSpy('navigate') }
        },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => null } } }
        },
        {
          provide: Location,
          useValue: { back: jasmine.createSpy('back') }
        },
        {
          provide: ProductsService,
          useValue: productsServiceSpy
        },
        ChangeDetectorRef
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    productsService = TestBed.inject(ProductsService) as jasmine.SpyObj<ProductsService>;
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.productForm.get('id')?.value).toBe('');
    expect(component.productForm.get('name')?.value).toBe('');
  });

  it('should validate required fields', () => {
    const form = component.productForm;
    expect(form.valid).toBe(false);

    form.patchValue({
      id: 'test-1',
      name: 'Test Product Name',
      description: 'Test Description for product',
      logo: 'logo.png',
      releaseDate: '2024-12-31',
      revisionDate: '2025-12-31'
    });

    expect(form.get('id')?.valid).toBe(true);
    expect(form.get('name')?.valid).toBe(true);
  });

  it('should not submit invalid form', () => {
    spyOn(store, 'dispatch');
    component.onSubmit();
    expect(store.dispatch).not.toHaveBeenCalled();
  });

  it('should reset form', () => {
    component.productForm.patchValue({ id: 'test-1', name: 'Test' });
    component.onReset();
    expect(component.productForm.get('id')?.value).toBe('');
  });
});
