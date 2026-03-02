import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListPageComponent } from './features/products/pages/product-list-pages/product-list-page.component';
import { ProductFormComponent } from './features/products/components/product-form/product-form.component';

const routes: Routes = [
  {
    path: '',
    component: ProductListPageComponent
  },
  { 
    path: 'product', 
    component: ProductFormComponent 
  },
  { 
    path: 'product/:id', 
    component: ProductFormComponent 
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
