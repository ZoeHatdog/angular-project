import { Component, input } from '@angular/core';
import { Product } from '../../../interface/product.interface';
import { PrimaryButtonComponent } from "../../../components/primary-button/primary-button.component";
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../services/cart.service';
@Component({
  selector: 'app-product-card',
  template: `
   <div
  class="bg-white shadow-lg border border-gray-200 rounded-xl p-6 flex flex-col gap-4 relative max-w-sm mx-auto"
>
  <div class="flex justify-center mb-4">
    <img
      [src]="product().image"
      alt="{{ product().title }}"
      class="w-48 h-40 object-contain"
    />
  </div>
  <div class="flex flex-col items-center gap-1 text-center">
    <h3 class="text-lg font-semibold text-gray-800 truncate" title="{{ product().title }}">
      {{ product().title }}
    </h3>
    <p class="text-gray-600 font-medium text-base">$ {{ product().price }}</p>
  </div>
 <div class="flex items-center gap-2 ml-6">
      <label for="qty-input" class="text-sm font-medium text-gray-700">
        Quantity:
      </label>
      <input
        id="qty-input"
        type="number"
        min="1"
        [max]="product().stock ?? 0"
        [(ngModel)]="quantity"
        class="border rounded px-3 py-1 text-center w-20"
        [disabled]="(product().stock ?? 0) === 0"
        placeholder="Qty"
      />
  </div>



  
    <app-primary-button
        label="Add to Cart"
        class="mt-3"
        (click)="addToCart()"
        
      >
    </app-primary-button>
  <span
    class="absolute top-3 right-4 text-sm font-semibold px-3 py-1 rounded-full"
    [class.bg-green-100]="product().stock"
    [class.text-green-700]="product().stock"
    [class.bg-red-100]="!product().stock"
    [class.text-red-700]="!product().stock"
  >
    {{ product().stock ? (product().stock + ' left') : 'Out of stock' }}
  </span>
</div>


  `,
  styles: ``,
  imports: [PrimaryButtonComponent, FormsModule]
})
export class ProductCardComponent {
  product = input.required<Product>();  
  quantity = 1;

  constructor(private cartService: CartService){}

  addToCart() {
    if (!this.product().stock || this.product().stock === 0) {
      alert('This item is out of stock!');
      return;
    }
    
    if (this.quantity > 0 && this.quantity <= (this.product().stock ?? 0)) {
      this.cartService.addToCart(this.product(), this.quantity);
      this.quantity = 1;
    }
  }

}
