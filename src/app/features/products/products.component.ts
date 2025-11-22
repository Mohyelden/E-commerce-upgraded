import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { ProductsService } from '../../Core/services/products/products.service';
import { Product } from '../../Core/models/product.interface';
import { CartService } from '../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgxPaginationModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  productList: Product[] = [];

  pageSize = 16;
  page = 1;
  total = 0;

  // Track loading state per product
  adding = new Set<string>();

  ngOnInit(): void {
    this.getAllProductData();
  }

  getAllProductData(pageNumber: number = 1): void {
    this.productsService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.productList = res?.data ?? [];
        const meta = res?.metadata ?? {};
        this.pageSize = meta.limit ?? this.pageSize;
        this.page     = meta.currentPage ?? pageNumber;
        this.total    = meta.total ?? res?.total ?? res?.results ?? this.productList.length;
      },
      error: (err) => console.error(err)
    });
  }

  pageChanged(newPage: number): void {
    this.getAllProductData(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  pageSizeChanged(newSize: number): void {
    this.pageSize = newSize;
    this.page = 1;
  }

  addProductItemCart(id: string): void {
    if (!id || this.adding.has(id)) return;

    this.adding.add(id);
    this.cartService.AddProductToCArt(id).subscribe({
      next: (res) => {
        this.adding.delete(id);
        if (res?.status === 'success') {
          this.toastr.success(res?.message ?? 'Product added to cart');
        } else {
          // Non-standard success response
          this.toastr.info('Added to cart.');
        }
      },
      error: (err) => {
        this.adding.delete(id);
        const msg =
          err?.error?.message ||
          err?.message ||
          'Failed to add product to cart';
        this.toastr.error(msg);
        console.error('Add to cart failed:', err);
      }
    });
  }
}
