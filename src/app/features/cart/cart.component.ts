import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  private readonly cartService = inject(CartService);

  cart: any = null;    // will hold the full cart response
  loading = false;
  
  ngOnInit(): void {
    this.getAllItemsOfCart();
  }

  getAllItemsOfCart(): void {
    this.loading = true;
    this.cartService.GetAllCArtProducts().subscribe({
      next: (res) => {
        this.cart = res;   // bind entire API response
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}
