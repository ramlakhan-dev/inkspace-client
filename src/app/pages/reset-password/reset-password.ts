import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { ActivatedRoute, Router } from '@angular/router';
import { ResetPasswordRequest } from '../../models/reset-password-request';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.html',
  styles: ``,
})
export class ResetPassword {

    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    loading = signal(false);
    successMessage = signal('');
    errorMessage = signal('');

    resetPassForm = this.fb.group({
        password: ['', [
            Validators.required,
            Validators.minLength(6)
        ]],
    });

    resetPassword() {
        
        if (this.resetPassForm.invalid) {
            this.resetPassForm.markAllAsTouched();
            return;
        }

        this.loading.set(true);
        
        const resetPasswordRequest: ResetPasswordRequest = {
            password: this.resetPassForm.value.password!
        };

        const token = this.route.snapshot.queryParamMap.get('token');
        if (!token) {
            this.loading.set(false);
            this.errorMessage.set('Invalid verification link');
            return;
        }

        this.authService.resetPassword(token, resetPasswordRequest)
            .pipe(
                finalize(() => this.loading.set(false))
            )
            .subscribe({
                next: response => {
                    this.successMessage.set(response.message);
                    this.resetPassForm.reset();
                    this.router.navigate(['/signin']);
                },
                error: err => {
                    this.errorMessage.set(err.error?.message);
                    this.resetPassForm.reset();
                }
            });
    }
}
