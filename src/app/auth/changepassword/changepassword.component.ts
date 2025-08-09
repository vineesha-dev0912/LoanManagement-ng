import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-changepassword',
  templateUrl: './changepassword.component.html',
  styleUrls: ['./changepassword.component.scss']
})
export class ChangepasswordComponent {
  form = this.fb.group({
    currentPassword: ['', [Validators.required, Validators.minLength(6)]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmNewPassword: ['', [Validators.required]]
  }, { validators: passwordMatchValidator });

  submitting = false;
  message = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    // Simulate password change success
    setTimeout(() => {
      this.submitting = false;
      this.message = 'Password changed successfully';
      this.router.navigateByUrl('/auth/profile');
    }, 500);
  }
}

function passwordMatchValidator(group: any) {
  const p = group.get('newPassword')?.value;
  const c = group.get('confirmNewPassword')?.value;
  return p === c ? null : { passwordMismatch: true };
}
