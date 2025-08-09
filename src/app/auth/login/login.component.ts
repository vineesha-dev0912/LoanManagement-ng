import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3)]]
  });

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
    const { email, password } = this.form.value as { email: string; password: string };
    this.auth
      .loginWithBackend(email, password)
      .pipe(finalize(() => (this.submitting = false)))
      .subscribe({
        next: user => {
          if (user.role === 'admin') {
            this.router.navigateByUrl('/admin');
          } else {
            this.errorMessage = 'You are not authorized to access the admin area.';
          }
        },
        error: err => {
          this.errorMessage = 'Login failed';
        }
      });
  }
}

// removed local id helper; backend provides user info
