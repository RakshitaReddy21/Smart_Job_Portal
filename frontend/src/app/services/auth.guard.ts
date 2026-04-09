// ============================================================
// services/auth.guard.ts — Route Guard
//
// canActivate() is called by Angular Router BEFORE loading
// a protected route. If the user is not logged in, they are
// redirected to /login automatically.
// ============================================================

import { Injectable }       from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService }      from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.isLoggedIn()) {
      return true;   // ✅ Allow navigation
    }
    // ❌ Not logged in — redirect to login
    this.router.navigate(['/login']);
    return false;
  }
}