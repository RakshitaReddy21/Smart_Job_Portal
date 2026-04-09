// ============================================================
// components/login/login.component.ts
// Uses ReactiveFormsModule for form validation
// ============================================================

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router }            from '@angular/router';
import { AuthService }       from '../../services/auth.service';

@Component({
  selector:    'app-login',
  templateUrl: './login.component.html',
  styleUrls:   ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading  = false;
  errorMsg   = '';
  showPass   = false;

  constructor(
    private fb:   FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // If already logged in, skip to jobs
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/jobs']);
      return;
    }

    // Build reactive form with validators
    this.loginForm = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Convenience getters for template access
  get email()    { return this.loginForm.get('email')!;    }
  get password() { return this.loginForm.get('password')!; }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMsg  = '';

    this.auth.login(this.email.value, this.password.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/jobs']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMsg  = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }

  // Fill demo credentials
  fillDemo(): void {
    this.loginForm.setValue({ email: 'arjun@demo.com', password: 'demo123' });
  }
}