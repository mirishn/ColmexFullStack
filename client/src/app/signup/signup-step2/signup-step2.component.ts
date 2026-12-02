import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';

import { HttpErrorResponse } from '@angular/common/http';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { SignupService } from '../signup.service';


const passwordsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordMismatch: true } : null;
};

@Component({
  selector: 'app-signup-step2',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './signup-step2.component.html'
})
export class SignupStep2Component {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private signup = inject(SignupService);
  private auth = inject(AuthService);

  submitted = false;
  submitting = false;
  serverError: string | null = null;

  form = this.fb.nonNullable.group(
    {
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    },
    { validators: passwordsMatch }
  );

  constructor() {
    if (!this.signup.details) {
      this.router.navigate(['/signup']);
    }
  }

  showError(name: 'password' | 'confirmPassword'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted);
  }

  get showMismatch(): boolean {
    const confirm = this.form.controls.confirmPassword;
    return this.form.hasError('passwordMismatch') && (confirm.touched || this.submitted);
  }

  back(): void {
    this.router.navigate(['/signup']);
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const details = this.signup.details;
    if (!details || this.submitting) {
      return;
    }

    this.submitting = true;
    this.serverError = null;

    this.auth
      .register({
        fullName: details.fullName,
        email: details.email,
        phoneNumber: details.phone,
        password: this.form.getRawValue().password
      })
      .subscribe({
        next: () => {
          this.signup.reset();
          this.router.navigate(['/home']);
        },
        error: (err: HttpErrorResponse) => {
          this.submitting = false;
          this.serverError =
            err.status === 409
              ? 'An account with this email already exists.'
              : 'Something went wrong. Please try again.';
        }
      });
  }
}
