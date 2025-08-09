import { Component, signal } from '@angular/core';
import { PrimaryButtonComponent } from '../primary-button/primary-button.component';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButtonComponent],
  template: `
    <div class="bg-slate-100 px-4 py-3 items-center shadow-md flex justify-between">
      <span class="text-2xl">{{ title() }}</span>
      <app-primary-button
        [label]="'Cart (' + cartCount + ')'"
        (btnClicked)="showButtonClicked()"
      ></app-primary-button>
    </div>
  `,
  styles: ``
})
export class HeaderComponent {
  title = signal('JR Dev Practical Exam');

  constructor(private cartService: CartService, private router: Router) {}

  get cartCount() {
    return this.cartService.cartCount();
  }

  showButtonClicked() {
    this.router.navigate(['/cart']);
  }
}
