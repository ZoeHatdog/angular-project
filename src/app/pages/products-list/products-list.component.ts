import { Component, signal, OnInit } from '@angular/core';
import { Product } from '../../interface/product.interface';
import { ProductCardComponent } from './product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <div class="p-8 grid grid-cols-5 gap-4">
      <app-product-card *ngFor="let product of products()" [product]="product"></app-product-card>
    </div>
  `,
  styles: ``
})
export class ProductsListComponent implements OnInit {
  products = signal<Product[]>([]);

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error('Failed to fetch products', err)
    });
  }
}
