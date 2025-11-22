import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink,CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly cookieService = inject(CookieService);

  loginForm: FormGroup = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.minLength(6)]],
  });

  loading = false;
  serverError: string | null = null;
  registeredJustNow = false;
  showPassword = false; // for toggle

  get f() { return this.loginForm.controls; }

  ngOnInit(): void {
    this.registeredJustNow = this.route.snapshot.queryParamMap.get('registered') === '1';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  private normalizeLoginError(err: HttpErrorResponse): string {
    if (err.status === 401 || err.status === 400) {
      return 'Invalid email or password.';
    }

    const candidates: unknown[] = [
      err.error?.message,
      err.error?.error?.message,
      Array.isArray(err.error?.errors) && err.error.errors.length
        ? err.error.errors.map((e: any) => e?.msg || e?.message).join(' • ')
        : null,
      typeof err.error === 'string' ? err.error : null,
      err.message
    ].filter(Boolean);

    return candidates.length
      ? String(candidates[0])
      : 'Something went wrong while signing in. Please try again.';
  }

  submit(): void {
    this.serverError = null;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const payload = this.loginForm.value;

    this.auth.loginForm(payload).subscribe({
      next: (res) => {
        this.loading = false;


        // localStorage.setItem('token', res.token); // optional


        this.cookieService.set('token',res.token);
        console.log(this.auth.decodeToken());
        
        this.router.navigate(['/']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.serverError = this.normalizeLoginError(err);
      }
    });
  }
}
