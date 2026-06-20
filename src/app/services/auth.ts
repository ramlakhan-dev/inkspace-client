import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../environments/environment';
import { SignUpRequest } from '../models/signup-request';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response';
import { UserResponse } from '../models/user-response';
import { SignInRequest } from '../models/signin-request';
import { ForgotPasswordRequest } from '../models/forgot-password-request';
import { ResetPasswordRequest } from '../models/reset-password-request';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/auth`;

    currentUser = signal<UserResponse | null>(null);

    initializeAuth(): Promise<void> {
        return new Promise((resolve) => {
            this.http.get<ApiResponse<UserResponse>>(
                `${this.apiUrl}/me`,
                { withCredentials: true }
            ).subscribe({
                next: response => {
                    this.currentUser.set(response.data);
                    resolve();
                }, error: () => {
                    this.currentUser.set(null);
                    resolve();
                }
            });
        });
    }

    isAuthenticated(): boolean {
        return this.currentUser() !== null;
    }

    signUp(signUpRequest: SignUpRequest): Observable<ApiResponse<UserResponse>> {
        return this.http.post<ApiResponse<UserResponse>>(
            `${this.apiUrl}/signup`, signUpRequest
        );
    }

    verifyEmail(token: string): Observable<ApiResponse<void>> {
        return this.http.get<ApiResponse<void>>(
            `${this.apiUrl}/verify-email?token=${token}`
        );
    }

    signIn(signInRequest: SignInRequest): Observable<ApiResponse<UserResponse>> {
        return this.http.post<ApiResponse<UserResponse>>(
            `${this.apiUrl}/signin`, signInRequest, {
                withCredentials: true
            }
        );
    }

    refresh() {
        return this.http.post<ApiResponse<void>>(
            `${this.apiUrl}/refresh`,
            {},
            {
                withCredentials: true
            }
        );
    }

    forgotPassword(forgotPasswordRequest: ForgotPasswordRequest): Observable<ApiResponse<void>> {
        return this.http.post<ApiResponse<void>>(
            `${this.apiUrl}/forgot-password`, forgotPasswordRequest
        );
    } 

    resetPassword(token: string, resetPasswordRequest: ResetPasswordRequest): Observable<ApiResponse<void>> {
        return this.http.post<ApiResponse<void>>(
            `${this.apiUrl}/reset-password?token=${token}`, resetPasswordRequest
        )
    }
}
