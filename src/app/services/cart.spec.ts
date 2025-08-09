import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { Product } from '../interface/product.interface';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });
  // CODE FOR ADDING PRODUCT IN CART 
  it('should add a product to the cart', () => {
    const product: Product = {
      id: 1,
      title: 'Test Product',
      image: 'test.jpg',
      price: 100,
      stock: 5
    };

    service.addToCart(product, 2);

    const items = service.items();
    expect(items.length).toBe(1);
    expect(items[0].product.title).toBe('Test Product');
    expect(items[0].quantity).toBe(2);
  });
  // CODE FOR EXCEED STOCK 
  it('should not exceed stock quantity when adding', () => {
    const product: Product = {
      id: 2,
      title: 'Limited Stock Product',
      image: 'test2.jpg',
      price: 50,
      stock: 3
    };

    service.addToCart(product, 5);

    const items = service.items();
    expect(items[0].quantity).toBe(3); 
  });

  // CODE FOR COUPON TEST 
  it('should apply SAVE10 coupon and give correct discount price', () =>{
    const product: Product ={
      id: 3,
      title: 'Cheap Item',
      image: 'test3.jpg',
      price: 10,
      stock: 5
    }
    service.addToCart(product,1);
    service.setCouponCode('SAVE10');

    expect(service.discountedTotal()).toBe(10);
  });

  it('should apply SAVE10 coupon and give correct discount price', () =>{
    const product: Product ={
      id: 3,
      title: 'Expensive Item',
      image: 'test3.jpg',
      price: 1000,
      stock: 5
    }
    service.addToCart(product,1);
    service.setCouponCode('SAVE10');

    expect(service.discountedTotal()).toBe(950);
  });
  
});
