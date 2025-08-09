import { Routes } from '@angular/router';
import { ProductsListComponent } from './pages/products-list/products-list.component';
import { CartComponent } from './pages/cart/cart/cart.component';

export const appRoutes: Routes = [
  { path: '', component: ProductsListComponent },
  { path: 'cart', component: CartComponent },
];
