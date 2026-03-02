import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { Observable, Subject, takeUntil, filter, distinctUntilChanged, pairwise } from 'rxjs';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';

import { ProductFormModel } from '../../models/product-form.model';
import { selectLoading, selectProductsError, selectProductById } from '../../store/products.selectors';
import * as ProductsActions from '../../store/products.actions';

import { TEXTS } from 'src/app/core/config/texts';
import { Product } from '../../models/product.model';
import { ProductsService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit, OnDestroy {

  productForm!: FormGroup<ProductFormModel>;
  loading$!: Observable<boolean>;
  error$!: Observable<any>;

  texts = TEXTS;
  isEditMode = false;
  showSuccessModal = false;
  showErrorModal = false;
  errorMessage = '';
  productId: string | null = null;
  private destroy$ = new Subject<void>();
  private operationSuccess = false;

  constructor(
    private fb: FormBuilder,
    private location: Location,
    private store: Store,
    private router: Router,
    private route: ActivatedRoute,
    private actions$: Actions,
    private productsService: ProductsService,
    private cdr: ChangeDetectorRef
  ) {
     this.productForm = this.fb.group<ProductFormModel>({
      id: this.fb.control('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(10)
        ]
      }),
      name: this.fb.control('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(100)
        ]
      }),
      description: this.fb.control('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(200)
        ]
      }),
      logo: this.fb.control('', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      releaseDate: this.fb.control('', {
        nonNullable: true,
        validators: [Validators.required, this.releaseDateValidator()]
      }),
      revisionDate: this.fb.control('', {
        nonNullable: true,
        validators: [Validators.required]
      })
    }, { validators: [this.revisionDateValidator()] });
  }

  ngOnInit(): void {
    this.loading$ = this.store.select(selectLoading);
    this.error$ = this.store.select(selectProductsError);

    this.productId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.productId;

    if (this.isEditMode && this.productId) {
      this.loadProduct(this.productId);
      this.productForm.get('id')?.disable();
    }

    this.listenToSuccess();
    this.listenToErrors();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  listenToSuccess(): void {
    this.actions$.pipe(
      ofType(ProductsActions.createProductSuccess, ProductsActions.updateProductSuccess),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      setTimeout(() => {
        this.showSuccessModal = true;
        this.cdr.detectChanges();
        setTimeout(() => {
          this.showSuccessModal = false;
          this.router.navigate(['/']);
        }, 3000);
      }, 300);
    });
  }

  listenToErrors(): void {
    this.actions$.pipe(
      ofType(
        ProductsActions.createProductFailure,
        ProductsActions.updateProductFailure,
        ProductsActions.loadProductsFailure
      ),
      takeUntil(this.destroy$)
    ).subscribe((action: any) => {
      this.errorMessage = action.error?.message || this.texts.modals.error.generic;
      this.showErrorModal = true;
      setTimeout(() => {
        this.showErrorModal = false;
      }, 3000);
    });
  }

  loadProduct(id: string): void {
    this.store.select(selectProductById(id)).subscribe({
      next: (product) => {
        if (product) {
          this.productForm.patchValue(product);
        }
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const product = { ...this.productForm.getRawValue() } as Product;

    if (this.isEditMode) {
      this.store.dispatch(ProductsActions.updateProduct({ product }));
    } else {
      this.productsService.verifyProductExists(product.id).subscribe({
        next: (exists) => {
          if (exists) {
            this.errorMessage = this.texts.modals.error.productExists;
            this.showErrorModal = true;
            setTimeout(() => {
              this.showErrorModal = false;
            }, 3000);
          } else {
            this.store.dispatch(ProductsActions.createProduct({ product }));
            this.onReset();
          }
        },
        error: () => {
          this.store.dispatch(ProductsActions.createProduct({ product }));
          this.onReset();
        }
      });
    }
  }

  onReset(): void {
    this.productForm.reset();
  }

  onGoBack() {
    this.location.back();
  }

  private releaseDateValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      if (!control.value) return null;

      const input = control.value as string; 
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0'); 
      const dd = String(today.getDate()).padStart(2, '0');

      const todayStr = `${yyyy}-${mm}-${dd}`;

      return input >= todayStr ? null : { invalidReleaseDate: true };
    };
  }

  private revisionDateValidator(): ValidatorFn {
    return (group: AbstractControl) => {
      const releaseControl = group.get('releaseDate');
      const revisionControl = group.get('revisionDate');

      if (!releaseControl || !revisionControl) return null;

      const release = releaseControl.value as string;
      const revision = revisionControl.value as string;

      if (!release || !revision) return null;

      const [year, month, day] = release.split('-').map(Number);
      const expectedRevision = `${year + 1}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

      let errors: any = null;
      if (revision < release) {
        errors = { ...errors, beforeRelease: true };
      }

      if (revision !== expectedRevision) {
        errors = { ...errors, notOneYearAfter: true };
      }

      revisionControl.setErrors(errors);

      return null;
    };
  }
  
  get hasError() {
    return (controlName: keyof ProductFormModel) => {
      const control = this.productForm.get(controlName);
      return !!(control && control.touched && control.invalid);
    };
  }
}