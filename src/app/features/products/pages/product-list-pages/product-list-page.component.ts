import { Component } from '@angular/core';

import { Store } from '@ngrx/store';
import * as ProductsActions from '../../store/products.actions';
import * as ProductsSelectors from '../../store/products.selectors';
import { Router } from '@angular/router';
import { TEXTS } from 'src/app/core/config/texts';

@Component({
  selector: 'app-product-list-page',
  templateUrl: './product-list-page.component.html',
  styleUrls: ['./product-list-page.component.css']
})
export class ProductListPageComponent {

  texts = TEXTS

  products$ = this.store.select(ProductsSelectors.selectVisibleProducts);
  loading$ = this.store.select(ProductsSelectors.selectLoading);
  pageSize$ = this.store.select(ProductsSelectors.selectPageSize);
  totalPages$ = this.store.select(ProductsSelectors.selectTotalPages);
  currentPage$ = this.store.select(ProductsSelectors.selectCurrentPage);

  constructor(
    private store: Store,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.store.dispatch(ProductsActions.loadProducts());
  }

   changePageSize(size: number) {
    this.store.dispatch(ProductsActions.setPageSize({ pageSize: size }));
  }

  changePage(page: number) {
    this.store.dispatch(ProductsActions.setCurrentPage({ page }));
  }

  goToProductForm() {
    this.router.navigate(['/product']);
  }

  onSearchChange(searchTerm: string) {
    this.store.dispatch(ProductsActions.setSearchTerm({ searchTerm }));
  }

}