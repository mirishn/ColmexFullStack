import { Injectable } from '@angular/core';

export interface SignupDetails {
  fullName: string;
  email: string;
  phone: string;
}

/** Keeps the data entered across the signup steps. */
@Injectable({ providedIn: 'root' })
export class SignupService {
  details: SignupDetails | null = null;

  reset(): void {
    this.details = null;
  }
}
