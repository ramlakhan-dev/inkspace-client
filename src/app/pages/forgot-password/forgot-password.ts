import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { ForgotPasswordRequest } from '../../models/forgot-password-request';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forgot-password.html',
  styles: ``,
})
export class ForgotPassword {

    private fb = inject(FormBuilder);
    private authService = inject(AuthService);

    loading = signal(false);
    successMessage = signal('');
    errorMessage = signal('');

    forgotPassForm = this.fb.group({
        email: ['', [
            Validators.required,
            Validators.email
        ]],
    });

    sendResetPasswordLink() {

        if (this.forgotPassForm.invalid) {
            this.forgotPassForm.markAllAsTouched();
            return;
        }

        this.loading.set(true);

        const forgotPasswordRequest: ForgotPasswordRequest = {
            email: this.forgotPassForm.value.email!
        };

        this.authService.forgotPassword(forgotPasswordRequest)
            .pipe(
                finalize(() => this.loading.set(false))
            )
            .subscribe({
                next: response => {
                    this.successMessage.set(response.message);
                    this.forgotPassForm.reset();
                },
                error: err => {
                    this.errorMessage.set(err.error?.message);
                    this.forgotPassForm.reset();
                }
            });
    }
}
