import { Component } from '@angular/core';
import { combineLatest, map, Observable } from 'rxjs';
import { Store } from '@ngrx/store';

import { LoadingService } from './core/services/loading.service';
import { ProductsState } from './features/products/store/products.state';
import { selectLoading } from './features/products/store/products.selectors';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'BancoFront';

  loading$: Observable<boolean>;

  constructor(
    private loadingService: LoadingService,
    private store: Store<ProductsState>
  ) {
    this.loading$ = combineLatest([
      this.loadingService.loading$,
      this.store.select(selectLoading)
    ]).pipe(
      map(([serviceLoading, storeLoading]) => serviceLoading || storeLoading)
    );
  }
}
