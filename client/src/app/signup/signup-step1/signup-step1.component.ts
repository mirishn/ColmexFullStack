import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SignupService } from '../signup.service';

@Component({
  selector: 'app-signup-step1',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './signup-step1.component.html'
})
export class SignupStep1Component {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private signup = inject(SignupService);

  submitted = false;

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s-]{7,15}$/)]]
  });

  constructor() {
    // Restore values when the user comes back from step 2.
    if (this.signup.details) {
      this.form.setValue(this.signup.details);
    }
  }

  showError(name: 'fullName' | 'email' | 'phone'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted);
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.signup.details = this.form.getRawValue();
    this.router.navigate(['/signup/password']);
  }
}
