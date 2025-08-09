import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, UserRole, AuthUser } from '../../shared/services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  roles: UserRole[] = ['customer', 'officer'];
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
    role: ['customer', Validators.required]
  }, { validators: passwordMatchValidator });

  submitting = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  submit(): void {
    this.errorMessage = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    const { email, password, role } = this.form.value as { email: string; password: string; confirmPassword: string; role: UserRole };
    // Simulate registration then login via backend (if you have a register API, swap to that)
    this.auth
      .loginWithBackend(email, password)
      .pipe(finalize(() => (this.submitting = false)))
      .subscribe({
        next: (user: AuthUser) => {
          const next = user.role === 'officer' ? '/officer' : '/customer';
          this.router.navigateByUrl(next);
        },
        error: () => (this.errorMessage = 'Registration/Login failed')
      });
  }
}

function passwordMatchValidator(group: any) {
  const p = group.get('password')?.value;
  const c = group.get('confirmPassword')?.value;
  return p === c ? null : { passwordMismatch: true };
}

// removed local id helper; backend provides user info
