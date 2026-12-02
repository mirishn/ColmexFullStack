import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

// Requests where a 401 is an expected answer, handled by the caller itself.
const SKIP = ['/api/auth/login', '/api/auth/me'];

/**
 * If any other API call returns 401 (e.g. the session cookie expired),
 * clear the logged-in user and send them to the login page.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && !SKIP.some(u => req.url.startsWith(u))) {
        auth.clearUser();
        router.navigate(['/login']);
      }
      return throwError(() => err);
    })
  );
};
