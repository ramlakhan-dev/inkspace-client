import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { SignUpRequest } from '../models/signup-request';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response';
import { UserResponse } from '../models/user-response';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/auth`;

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
}
