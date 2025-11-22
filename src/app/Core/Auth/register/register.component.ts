import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // <-- add this
import { AuthService } from '../services/auth.service';

/** Group-level validator: password === rePassword */
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const pwd = group.get('password')?.value;
  const repwd = group.get('rePassword')?.value;
  return pwd && repwd && pwd !== repwd ? { passwordsMismatch: true } : null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,          // <-- and include it here
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);


  // toggles for eye icons
showPassword = false;
showRePassword = false;

// convenience getters for input types
get passwordType(): 'text' | 'password' {
  return this.showPassword ? 'text' : 'password';
}
get rePasswordType(): 'text' | 'password' {
  return this.showRePassword ? 'text' : 'password';
}

// optional: one handler if you prefer
toggle(which: 'pw' | 'repw'): void {
  if (which === 'pw') this.showPassword = !this.showPassword;
  else this.showRePassword = !this.showRePassword;
}

  registerForm: FormGroup = this.fb.group(
    {
      name: [null, [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(6)]],
      rePassword: [null, [Validators.required, Validators.minLength(6)]],
      phone: [null, [Validators.required, Validators.pattern(/^[+]?[\d\s()-]{8,}$/)]],
    },
    { validators: passwordsMatch }
  );

  loading = false;
  serverError: string | null = null;

  get f() { return this.registerForm.controls; }
  get formErrors() { return this.registerForm.errors; }

  private normalizeApiError(err: HttpErrorResponse): string {
    if (err.status === 409) return 'An account with this email already exists. Try signing in instead.';

    const candidates: unknown[] = [
      err.error?.message,
      err.error?.error?.message,
      Array.isArray(err.error?.errors) && err.error.errors.length
        ? err.error.errors.map((e: any) => e?.msg || e?.message).join(' • ')
        : null,
      typeof err.error === 'string' ? err.error : null,
      err.message
    ].filter(Boolean);

    if (candidates.length) {
      const msg = String(candidates[0]).toLowerCase();
      if (msg.includes('already') && (msg.includes('exist') || msg.includes('used') || msg.includes('registered'))) {
        return 'An account with this email already exists. Try signing in instead.';
      }
      return String(candidates[0]);
    }
    return 'Something went wrong while creating your account. Please try again.';
  }

  submit(): void {
    this.serverError = null;
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.auth.registerForm(this.registerForm.value).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login'], { queryParams: { registered: '1' } });
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.serverError = this.normalizeApiError(err);
      }
    });
  }
}
