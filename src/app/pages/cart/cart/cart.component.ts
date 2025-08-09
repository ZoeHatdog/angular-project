import { Component, effect, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem, CartService } from '../../../services/cart.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="p-8">
      <h2 class="text-2xl font-bold mb-6">Shopping Cart</h2>

      <div *ngIf="cartItems().length === 0; else showCart">
        <p>Your cart is empty.</p>
      </div>

      <ng-template #showCart>
        <div *ngFor="let item of cartItems()" class="mb-4 border-b pb-4 flex justify-between items-center">
          <div>
            <h3 class="font-semibold">{{ item.product.title }}</h3>
            <p>Price: ₱{{ item.product.price }}</p>
            <p>Stock: {{ item.product.stock }}</p>
          </div>
          <div>
            <input
              type="number"
              min="1"
              [max]="item.product.stock ?? 0"
              [(ngModel)]="item.quantity"
              (ngModelChange)="updateQuantity(item.product.id, $event)"
              class="border rounded px-2 py-1 w-20 text-center"
            />
          </div>
          <button (click)="remove(item.product.id)" class="ml-4 text-red-600 hover:underline">Remove</button>
        </div>

    
        <div class="mt-6 flex gap-2 items-center">
          <input type="text" [(ngModel)]="couponCode"
            placeholder="Enter coupon code"
            class="border px-2 py-1 rounded w-48" />
          <button (click)="applyCoupon()" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Apply Coupon
          </button>
        </div>

     
        <div class="mt-6 font-bold text-lg">
          <div>Total: ₱{{ total() | number:'1.2-2' }}</div>
          <div *ngIf="discountedTotal() < total()">
            Discounted Total: <span class="text-green-600">₱{{ discountedTotal() | number:'1.2-2' }}</span>
          </div>
        </div>

        <button (click)="clear()" class="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Clear Cart</button>
      </ng-template>
    </div>
  `,
})
export class CartComponent {
  cartItems = signal<CartItem[]>([]);
  total = signal(0);
  discountedTotal = signal(0);
  couponCode = '';

  constructor(private cartService: CartService) {
    effect(() => {
      this.cartItems.set(this.cartService.items());
      this.total.set(this.cartService.total());
      this.discountedTotal.set(this.cartService.discountedTotal());
    });
  }

  updateQuantity(productId: number, quantity: number) {
    this.cartService.updateQuantity(productId, quantity);
  }

  remove(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  clear() {
    this.cartService.clearCart();
  }

  applyCoupon() {
    this.cartService.applyCoupon(this.couponCode);
  }
}
