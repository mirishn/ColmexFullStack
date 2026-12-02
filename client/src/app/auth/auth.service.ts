import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';

export interface RegisterRequest {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
}


@Injectable({ providedIn: 'root' })

export class AuthService {
  private http = inject(HttpClient);

  private readonly currUser = signal<User | null>(null);

  // The logged-in user, or null.
  readonly user = this.currUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currUser() !== null);

  //POST /api/auth/register. Fails with status 409 if the email is already registered. 
  register(request: RegisterRequest): Observable<User> {
    return this.http.post<User>('/api/auth/register', request).pipe(tap(user => this.currUser.set(user)));
  }

  // POST /api/auth/login. Fails with status 401 if the email or password is wrong. 
  login(request: LoginRequest): Observable<User> {
    return this.http.post<User>('/api/auth/login', request).pipe(tap(user => this.currUser.set(user)));
  }

  // GET /api/auth/me. Restores the session from the cookie; never fails. 
  loadCurrentUser(): Observable<User | null> {
    return this.http.get<User>('/api/auth/me').pipe(
      catchError(() => of(null)),
      tap(user => this.currUser.set(user))
    );
  }

  // Forget the user locally (used when the server says the session is no longer valid).
  clearUser(): void {
    this.currUser.set(null);
  }

  // POST /api/auth/logout. Clears the cookie on the server and the user here. 
  logout(): Observable<void> {
    return this.http.post<void>('/api/auth/logout', null).pipe(
      catchError(() => of(undefined)),
      map(() => undefined),
      tap(() => this.currUser.set(null))
    );
  }
}
