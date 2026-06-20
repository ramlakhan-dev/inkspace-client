import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const authService = inject(AuthService);
    const router = inject(Router);

    const request = req.clone({
        withCredentials: true
    });

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status === 401 && !request.url.includes('/auth/refresh')) {
                return authService.refresh().pipe(
                    switchMap(() => {
                        return next(
                            request.clone({
                                withCredentials: true
                            })
                        );
                    }),
                    catchError(refreshError => {
                        authService.currentUser.set(null);
                        router.navigate(['/signin']);
                        return throwError(() => refreshError);
                    })
                );
            }
            return throwError(() => error); 
        })
    );
};
