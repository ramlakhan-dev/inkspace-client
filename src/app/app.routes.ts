import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => 
            import('./pages/home/home')
                .then(c => c.Home)
        
    },

    {
        path: 'signup',
        loadComponent: () => 
            import('./pages/signup/signup')
                .then(c => c.Signup)
        
    },

    {
        path: 'signin',
        loadComponent: () => 
            import('./pages/signin/signin')
                .then(c => c.Signin)
        
    },

    {
        path: 'verify-email',
        loadComponent: () => 
            import('./pages/verify-email/verify-email')
                .then(c => c.VerifyEmail)
        
    },

    {
        path: 'forgot-password',
        loadComponent: () => 
            import('./pages/forgot-password/forgot-password')
                .then(c => c.ForgotPassword)
        
    },

    {
        path: 'reset-password',
        loadComponent: () => 
            import('./pages/reset-password/reset-password')
                .then(c => c.ResetPassword)
        
    },
    
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () => 
            import('./pages/dashboard/dashboard')
                .then(c => c.Dashboard)
        
    }
];
