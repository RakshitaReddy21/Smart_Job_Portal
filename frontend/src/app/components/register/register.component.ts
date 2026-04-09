// components/register/register.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router }            from '@angular/router';
import { AuthService }       from '../../services/auth.service';

@Component({
  selector:    'app-register',
  templateUrl: './register.component.html',
  styleUrls:   ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  isLoading  = false;
  errorMsg   = '';
  successMsg = '';
  showPass   = false;

  constructor(
    private fb:   FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/jobs']);
      return;
    }

    this.registerForm = this.fb.group({
      name:     ['', [Validators.required, Validators.minLength(2)]],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone:    ['', [Validators.pattern(/^[0-9]{10}$/)]],
      location: ['']
    });
  }

  get name()     { return this.registerForm.get('name')!;     }
  get email()    { return this.registerForm.get('email')!;    }
  get password() { return this.registerForm.get('password')!; }
  get phone()    { return this.registerForm.get('phone')!;    }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMsg  = '';

    this.auth.register(this.registerForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/jobs']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMsg  = err.error?.message || 'Registration failed. Please try again.';
      }
    });
  }
}