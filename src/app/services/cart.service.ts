import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from '../interface/product.interface';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>(this.loadCartFromStorage());
  private couponCode = signal<string>(''); 

  readonly items = this.cartItems;

  constructor() {
    
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this.cartItems()));
    });

 
    effect(() => {
      localStorage.setItem('coupon', this.couponCode());
    });

 
    const savedCoupon = localStorage.getItem('coupon');
    if (savedCoupon) {
      this.couponCode.set(savedCoupon);
    }
  }

  private loadCartFromStorage(): CartItem[] {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  }

  get total() {
    return computed(() =>
      this.cartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    );
  }

  get discountedTotal() {
    return computed(() => {
      if (this.couponCode().toUpperCase() !== 'SAVE10') {
        return this.total();
      }

      return this.cartItems().reduce((sum, item) => {
        const subtotal = item.product.price * item.quantity;
        if (subtotal >= 100) {
          const discount = Math.min(subtotal * 0.1, 50);
          return sum + (subtotal - discount);
        }
        return sum + subtotal;
      }, 0);
    });
  }

  applyCoupon(code: string) {
    const trimmedCode = code.trim().toUpperCase();

    if (trimmedCode !== 'SAVE10') {
      alert('Invalid coupon code! Please enter SAVE10.');
      this.couponCode.set('');
      return;
    }
  }

  cartCount() {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  }

  addToCart(product: Product, quantity: number) {
    const items = this.cartItems();
    const existingIndex = items.findIndex(i => i.product.id === product.id);

    if (existingIndex >= 0) {
      const existing = items[existingIndex];
      const newQty = Math.min(existing.quantity + quantity, product.stock ?? 0);
      items[existingIndex] = { product, quantity: newQty };
    } else {
      items.push({ product, quantity: Math.min(quantity, product.stock ?? 0) });
    }
    this.cartItems.set([...items]);
  }

  removeFromCart(productId: number) {
    this.cartItems.set(this.cartItems().filter(item => item.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number) {
    const items = this.cartItems();
    const index = items.findIndex(i => i.product.id === productId);

    if (index >= 0) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        const product = items[index].product;
        items[index] = { product, quantity: Math.min(quantity, product.stock ?? 0) };
        this.cartItems.set([...items]);
      }
    }
  }

  clearCart() {
    this.cartItems.set([]);
    this.couponCode.set('');
  }

  // FOR TESTING 
  setCouponCode(code: string) {
    this.couponCode.set(code);
  }
}
