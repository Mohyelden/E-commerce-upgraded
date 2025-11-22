import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailsService } from './services/product-details.service';
import { Details } from './Details-interfaces/details.interface';
import { CartService } from '../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productDetailsService = inject(ProductDetailsService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  id: string | null = null;
  ProductDetails: Details = {} as Details;

  ngOnInit(): void {
    this.getProductId();
    this.GetProductDetails();
  }

  getProductId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (UrlParams) => {
        this.id = UrlParams.get('id');
      }
    });
  }

  GetProductDetails(): void {
    this.productDetailsService.getProductDetails(this.id).subscribe({
      next: (res) => {
        this.ProductDetails = res.data;
      },
      error: (err) => {
        console.log(err);
      }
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
