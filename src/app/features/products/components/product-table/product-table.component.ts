import { Component, Input, Output, EventEmitter, HostListener, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import { Subject, takeUntil, timer } from 'rxjs';

import { Product } from '../../models/product.model';
import * as ProductsSelectors from '../../store/products.selectors';
import * as ProductsActions from '../../store/products.actions';

import { TEXTS } from 'src/app/core/config/texts';
import { PAGINATION_CONFIG } from 'src/app/constants/pagination.constants';
import { TIMING_CONFIG } from 'src/app/constants/timing.constants';
import { ModalService } from 'src/app/core/services/modal.service';

// [DP-OBSERVER] Observer Pattern - Subscribes to store and actions
// [DP-PRESENTER] Presenter Pattern - Smart component that manages business logic
@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.css']
})
export class ProductTableComponent implements OnInit, OnDestroy {
  @Input() products: Product[] | null = [];
  @Input() pageSize: number | null = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;
  @Input() currentPage: number | null = 1;
  @Input() totalPages: number | null = 1;

  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() pageChanged = new EventEmitter<number>();

  PAGINATION_OPTIONS = PAGINATION_CONFIG.PAGE_SIZE_OPTIONS;
  texts = TEXTS;
  modal$ = this.modalService.modal$;

  totalProducts$ = this.store.select(ProductsSelectors.selectTotalProducts);
  
  openedDropdownId: string | null = null;
  dropdownAbove: boolean = false;
  showDeleteModal: boolean = false;
  selectedProduct: Product | null = null;
  imageLoadError = new Set<string>();
  private destroy$ = new Subject<void>();
  
  constructor(
    private store: Store, 
    private router: Router,
    private actions$: Actions,
    private modalService: ModalService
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
      setTimeout(() => this.successHandler());
    });
  }

  private successHandler(): void {
    this.modalService.showSuccess(this.texts.modals.success.productDeleted);
    timer(TIMING_CONFIG.MODAL_DELAY_MS).subscribe(() =>  this.router.navigate(['/']));
  }

  listenToErrors(): void {
    this.actions$.pipe(
      ofType(ProductsActions.deleteProductFailure),
      takeUntil(this.destroy$)
    ).subscribe((action: any) => this.errorHandler(action));
  }

  private errorHandler(action: any): void {
    const message = action.error?.message || this.texts.modals.error.deleteError;
    this.modalService.showError(message);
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

  onImageError(productId: string): void {
    this.imageLoadError.add(productId);
  }
  
  hasImageError(productId: string): boolean {
    return this.imageLoadError.has(productId);
  }

  trackByProductId(index: number, product: Product): string {
    return product.id;
  }
}