import { Component, inject, Input, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
// If you don’t actually use Flowbite components here, you can remove Flowbite entirely.
import { FlowbiteService } from '../../../Core/services/flowbite-service.service';
import { initFlowbite } from 'flowbite';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  // true => auth layout (login/register)
  // false => main layout (home/products/categories/brands/search/cart/signout)
  @Input({ alias: 'isLogin' }) isAuthLayout = false;

  constructor(private flowbiteService: FlowbiteService) {}
  private readonly cookieService=inject(CookieService);
  private readonly router=inject(Router);

  signOut():void{
   this.cookieService.delete('token');
   this.router.navigate(['/login']);
  }


  ngOnInit(): void {
    // Optional: only needed if you actually use Flowbite dropdowns/accordions
    this.flowbiteService.loadFlowbite(() => initFlowbite());
  }
 
}
