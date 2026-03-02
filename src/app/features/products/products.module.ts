import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { ReactiveFormsModule } from '@angular/forms';

import { ProductListPageComponent } from './pages/product-list-pages/product-list-page.component';
import { ProductTableComponent } from './components/product-table/product-table.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProductsRoutingModule } from './products-routing.module';

import { productsReducer } from './store/products.reducer';
import { ProductsEffects } from './store/products.effects';

@NgModule({
  declarations: [
    ProductListPageComponent,
    ProductTableComponent,
    ProductFormComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ProductsRoutingModule,
    StoreModule.forFeature('products', productsReducer),
    EffectsModule.forFeature([ProductsEffects]),
    ReactiveFormsModule
  ],
  exports: [
    ProductListPageComponent,
    ProductFormComponent
  ]
})
export class ProductsModule {}