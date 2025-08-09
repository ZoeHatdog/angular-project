import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { ProductsListComponent } from "./pages/products-list/products-list.component";



@Component({
  selector: 'app-root',
  imports: [HeaderComponent, ProductsListComponent, RouterOutlet],
  template: `
    
    <app-header></app-header>
    <router-outlet></router-outlet>
  `,
  styles: [],
})
export class AppComponent {

}
