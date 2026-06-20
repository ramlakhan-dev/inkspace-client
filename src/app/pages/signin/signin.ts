import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { SignInRequest } from '../../models/signin-request';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signin.html',
  styles: ``,
})
export class Signin {

    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);

    loading = signal(false);
    successMessage = signal('');
    errorMessage = signal('');

    signInForm = this.fb.group({
        email: ['', [
            Validators.required,
            Validators.email
        ]],
        password: ['', [
            Validators.required,
        ]]
    })

    signIn() {
        if (this.signInForm.invalid) {
            this.signInForm.markAllAsTouched();
            return;
        }

        this.loading.set(true);

        const signInReuest: SignInRequest = {
            email: this.signInForm.value.email!,
            password: this.signInForm.value.password!
        };

        this.authService.signIn(signInReuest)
            .pipe(
                finalize(() => this.loading.set(false))
            )
            .subscribe({
                next: response => {
                    this.successMessage.set(response.message);
                    this.authService.currentUser.set(response.data);
                    this.signInForm.reset();
                    this.router.navigate(['/dashboard']);
                },
                error: err => {
                    this.errorMessage.set(err.error?.message);
                    this.signInForm.reset();
                }
            });
    }
}
