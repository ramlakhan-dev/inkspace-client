import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { SignUpRequest } from '../../models/signup-request';
import { finalize } from 'rxjs';

const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
        return null;
    }

    return password === confirmPassword ? null : { passwordMisMatch: true };
};

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styles: ``,
})
export class Signup {

    private fb = inject(FormBuilder);
    private authService = inject(AuthService);

    loading = signal(false);
    successMessage = signal('');
    errorMessage = signal('');

    signUpForm = this.fb.group({
        name: ['', Validators.required],
        email: ['', [
            Validators.required,
            Validators.email
        ]],
        password: ['', [
            Validators.required,
            Validators.minLength(6)
        ]],
        confirmPassword: ['', Validators.required]
    }, {
        validators: passwordMatchValidator
    });

    signUp() {

        if (this.signUpForm.invalid) {
            this.signUpForm.markAllAsTouched();
            return;
        }

        
        this.loading.set(true);
        const signUpRequest: SignUpRequest = {
            name: this.signUpForm.value.name!,
            email: this.signUpForm.value.email!,
            password: this.signUpForm.value.password!
        };

        this.authService.signUp(signUpRequest)
            .pipe(
                finalize(() => this.loading.set(false))
            )
            .subscribe({
                next: response => {
                    this.successMessage.set(response.message);
                    this.signUpForm.reset();
                },
                error: err => {
                    this.errorMessage.set(err.error?.message);
                    this.signUpForm.reset();
                }
            });
    }
}
