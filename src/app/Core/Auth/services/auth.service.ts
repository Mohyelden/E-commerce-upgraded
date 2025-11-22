import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CookieService } from 'ngx-cookie-service';
import { Router } from 'express';
import { jwtDecode } from "jwt-decode";
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly httpClient=inject(HttpClient);
  private readonly cookieService=inject(CookieService)

  registerForm(data:object):Observable<any>{
    return this.httpClient.post(environment.basUrl+'auth/signup',data)
  }

   loginForm(data:object):Observable<any>{
    return this.httpClient.post(environment.basUrl+'auth/signin',data)
  }

   decodeToken(){
    return  jwtDecode(this.cookieService.get('token'));
   }
}
