import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

/**
 * Guest Guard - Redirects authenticated users away from guest-only pages
 * Useful for login/signup pages that logged-in users shouldn't access
 * 
 * Usage in routes:
 * { path: 'login', component: LoginComponent, canActivate: [guestGuard] }
 */
export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    // User is already logged in, redirect to home
    router.navigate(['/']);
    return false;
  }

  return true;
};
