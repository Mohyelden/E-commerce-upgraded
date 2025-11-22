import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ProductsService } from '../../Core/services/products/products.service';
import { Product } from '../../Core/models/product.interface';
import { CategoryService } from '../../Core/services/categories/category.service';
import { Category } from '../../Core/models/category.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, DecimalPipe, CarouselModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly categoryService = inject(CategoryService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  productList: Product[] = [];
  categoryList: Category[] = [];

  // Hero carousel (top section)
  heroOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: false,
    nav: false,
    navText: ['‹', '›'],
    navSpeed: 700,
    items: 1
  };

  // Categories carousel
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    nav: true,
    navText: ['‹', '›'],
    navSpeed: 700,
    responsive: {
      0: { items: 2 },
      400: { items: 3 },
      740: { items: 4 },
      1024: { items: 6 }
    }
  };

  ngOnInit(): void {
    this.getAllProductData();
    this.getAllCategories();
  }

  private getAllProductData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.productList = res?.data ?? [];
      },
      error: (err) => console.error(err)
    });
  }

  private getAllCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categoryList = res?.data ?? [];
      },
      error: (err) => console.error(err)
    });
  }

  addProductItemCart(id: string): void {
    if (!id) return;
    this.cartService.AddProductToCArt(id).subscribe({
      next: (res) => {
        if (res?.status === 'success') {
          this.toastr.success(res?.message ?? 'Product added to cart');
        } else {
          this.toastr.info('Added to cart.');
        }
      },
      error: (err) => {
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
