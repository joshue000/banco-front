import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subject, takeUntil, timer, tap, switchMap } from 'rxjs';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';

import { ProductFormModel } from '../../models/product-form.model';
import { selectLoading, selectProductsError, selectProductById } from '../../store/products.selectors';
import * as ProductsActions from '../../store/products.actions';
import { Product } from '../../models/product.model';
import { DateValidators } from '../../validators/date.validator';

import { TEXTS } from 'src/app/core/config/texts';
import { TIMING_CONFIG } from 'src/app/constants/timing.constants';
import { VALIDATOR_CONFIG } from 'src/app/constants/validator.constants';
import { ModalService } from 'src/app/core/services/modal.service';

// [DP-OBSERVER] Observer Pattern - Subscribes to store and actions
// [DP-PRESENTER] Presenter Pattern - Smart component managing form logic
// [DP-FACADE] Facade Pattern - Simplifies interaction with complex form validation
@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit, OnDestroy {

  productForm!: FormGroup<ProductFormModel>;
  loading$!: Observable<boolean>;
  error$!: Observable<any>;
  modal$ = this.modalService.modal$;

  texts = TEXTS;
  isEditMode = false;
  productId: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private location: Location,
    private store: Store,
    private router: Router,
    private route: ActivatedRoute,
    private actions$: Actions,
    private modalService: ModalService
  ) {
     this.productForm = this.fb.group<ProductFormModel>({
      id: this.fb.control('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(VALIDATOR_CONFIG.ID_MIN_LENGTH),
          Validators.maxLength(VALIDATOR_CONFIG.ID_MAX_LENGTH)
        ]
      }),
      name: this.fb.control('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(VALIDATOR_CONFIG.NAME_MIN_LENGTH),
          Validators.maxLength(VALIDATOR_CONFIG.NAME_MAX_LENGTH)
        ]
      }),
      description: this.fb.control('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(VALIDATOR_CONFIG.DESCRIPTION_MIN_LENGTH),
          Validators.maxLength(VALIDATOR_CONFIG.DESCRIPTION_MAX_LENGTH)
        ]
      }),
      logo: this.fb.control('', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      releaseDate: this.fb.control('', {
        nonNullable: true,
        validators: [Validators.required, DateValidators.futureOrToday()]
      }),
      revisionDate: this.fb.control('', {
        nonNullable: true,
        validators: [Validators.required]
      })
    }, { validators: [DateValidators.exactlyOneYearAfter('releaseDate', 'revisionDate')] });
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
    ).subscribe(() => this.successHandler());
  }

  private successHandler(): void {
    this.modalService.showSuccess(this.texts.modals.success.changesSaved);
    timer(TIMING_CONFIG.MODAL_DELAY_MS).subscribe(() =>  this.router.navigate(['/']));
  }

  listenToErrors(): void {
    this.actions$.pipe(
      ofType(
        ProductsActions.createProductFailure,
        ProductsActions.updateProductFailure,
        ProductsActions.loadProductsFailure
      ),
      takeUntil(this.destroy$)
    ).subscribe((action: any) => this.errorHandler(action));
  }

  private errorHandler(action: any): void {
    const message = action.error?.code === 'DUPLICATE_ID' 
      ? this.texts.modals.error.productExists
      : action.error?.message || this.texts.modals.error.generic;
    this.modalService.showError(message);
  }

  loadProduct(id: string): void {
    this.store.select(selectProductById(id))
    .pipe(takeUntil(this.destroy$))
    .subscribe({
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
      this.store.dispatch(ProductsActions.verifyAndCreateProduct({ product }));
    }
  }

  onReset(): void {
    this.productForm.reset();
  }

  onGoBack() {
    this.location.back();
  }
  
  get hasError() {
    return (controlName: keyof ProductFormModel) => {
      const control = this.productForm.get(controlName);
      return !!(control && control.touched && control.invalid);
    };
  }
}