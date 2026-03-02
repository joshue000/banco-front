import { Component, Input, Output, EventEmitter, HostListener, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import { Subject, takeUntil } from 'rxjs';
import { Product } from '../../models/product.model';
import * as ProductsSelectors from '../../store/products.selectors';
import * as ProductsActions from '../../store/products.actions';

import { TEXTS } from 'src/app/core/config/texts';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.css']
})
export class ProductTableComponent implements OnInit, OnDestroy {
  @Input() products: Product[] | null = [];
  @Input() pageSize: number | null = 5;
  @Input() currentPage: number | null = 1;
  @Input() totalPages: number | null = 1;

  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() pageChanged = new EventEmitter<number>();

  PAGINATION_OPTIONS = [5, 10, 20];
  texts = TEXTS;

  totalProducts$ = this.store.select(ProductsSelectors.selectTotalProducts);
  
  openedDropdownId: string | null = null;
  dropdownAbove: boolean = false;
  showDeleteModal: boolean = false;
  showSuccessModal: boolean = false;
  showErrorModal: boolean = false;
  errorMessage = '';
  selectedProduct: Product | null = null;
  private destroy$ = new Subject<void>();
  
  constructor(
    private store: Store, 
    private router: Router,
    private actions$: Actions,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listenToDeleteSuccess();
    this.listenToErrors();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  listenToDeleteSuccess(): void {
    this.actions$.pipe(
      ofType(ProductsActions.deleteProductSuccess),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      setTimeout(() => {
        this.showSuccessModal = true;
        this.cdr.detectChanges();
        setTimeout(() => {
          this.showSuccessModal = false;
        }, 3000);
      }, 300);
    });
  }

  listenToErrors(): void {
    this.actions$.pipe(
      ofType(ProductsActions.deleteProductFailure),
      takeUntil(this.destroy$)
    ).subscribe((action: any) => {
      this.errorMessage = action.error?.message || this.texts.modals.error.deleteError;
      this.showErrorModal = true;
      setTimeout(() => {
        this.showErrorModal = false;
      }, 3000);
    });
  }

  toggleDropdown(productId: string, event: Event, index: number, total: number) {
  event.stopPropagation();
  this.openedDropdownId = this.openedDropdownId === productId ? null : productId;

  this.dropdownAbove = index === total - 1; 
}

  isDropdownAbove(productId: string) {
    return this.openedDropdownId === productId && this.dropdownAbove;
  }

  onEdit(product: Product, event: Event) {
    event.stopPropagation();
    this.openedDropdownId = null;
    this.router.navigate(['/product', product.id]);
  }

  onDelete(product: Product, event: Event) {
    event.stopPropagation();
    this.openedDropdownId = null;
    this.openDeleteModal(product);
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-container')) {
      this.openedDropdownId = null;
    }
  }

  onPageSizeChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const value = Number(selectElement.value);
    this.pageSizeChange.emit(value);
  }

  onPageChange(page: number) {
    this.pageChanged.emit(page);
  }

  get visiblePages(): (number | 'dots')[] {
    if (!this.totalPages || this.totalPages <= 4) {
      return Array.from({ length: this.totalPages ?? 0 }, (_, i) => i + 1);
    }

    const current = this.currentPage ?? 1;
    const last = this.totalPages;

    if (current <= 3) {
      return [1, 2, 3, 'dots', last];
    }

    if (current >= last - 2) {
      return [1, 'dots', last - 2, last - 1, last];
    }

    return [1, 'dots', current, 'dots', last];
  }

  get isFirstPage(): boolean {
    return (this.currentPage ?? 1) === 1;
  }

  get isLastPage(): boolean {
    return (this.currentPage ?? 1) === (this.totalPages ?? 1);
  }

  goToPrevious() {
    if (!this.isFirstPage) {
      this.onPageChange((this.currentPage ?? 1) - 1);
    }
  }

  goToNext() {
    if (!this.isLastPage) {
      this.onPageChange((this.currentPage ?? 1) + 1);
    }
  }

  openDeleteModal(product: Product) {
    this.selectedProduct = product;
    this.showDeleteModal = true;
  }

  onConfirmDelete() {
    if (this.selectedProduct) {
      this.store.dispatch(ProductsActions.deleteProduct({ id: this.selectedProduct.id }));
    }
    this.showDeleteModal = false;
  }

  onCancelDelete() {
    this.showDeleteModal = false;
  }
}