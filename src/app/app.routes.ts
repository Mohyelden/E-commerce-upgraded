import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './Core/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './Core/layouts/blank-layout/blank-layout.component';
import { LoginComponent } from './Core/Auth/login/login.component';
import { RegisterComponent } from './Core/Auth/register/register.component';
import { HomeComponent } from './features/home/home.component';
import { CartComponent } from './features/cart/cart.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { BrandsComponent } from './features/brands/brands.component';
import { ProductsComponent } from './features/products/products.component';
import { DetailsComponent } from './features/details/details.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { authGuard } from './Core/guards/auth-guard';
import { isloggedGuard } from './Core/guards/islogged-guard';

export const routes: Routes = 
[
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'',component:AuthLayoutComponent,canActivate:[isloggedGuard],children:[

        {path:'login',component:LoginComponent,title:'login page'},
        {path:'register',component:RegisterComponent,title:'register page'}
    ]},
    {path:'',component:BlankLayoutComponent,canActivate:[authGuard] ,children:[
        {path:'home',component:HomeComponent,title:'home page'},
        {path:'cart',component:CartComponent,title:'cart page'},
        {path:'categories',component:CategoriesComponent,title:'categories page'},
        {path:'brands',component:BrandsComponent,title:'brands page'},
        {path:'products',component:ProductsComponent,title:'products page'},
        {path:'details/:id',component:DetailsComponent,title:'details page'},
        {path:'checkout',component:CheckoutComponent,title:'checkout page'},
    ]},
    {path:'**',component:NotfoundComponent,title:'not founf component '}

];
