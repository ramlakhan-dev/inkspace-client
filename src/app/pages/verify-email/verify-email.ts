import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-verify-email',
  imports: [RouterLink],
  templateUrl: './verify-email.html',
  styles: ``,
})
export class VerifyEmail {

    private route = inject(ActivatedRoute);
    private authService = inject(AuthService);

    loading = signal(false);
    success = signal(false);
    errorMessage = signal('');


    ngOnInit(): void {
        const token = this.route.snapshot.queryParamMap.get('token');

        if (!token) {
            this.loading.set(false);
            this.errorMessage.set('Invalid verification link');
            return;
        }

        this.loading.set(true);
        this.authService.verifyEmail(token)
            .pipe(
                finalize(() => this.loading.set(false))
            )
            .subscribe({
                next: response => {
                    this.success.set(response.success);
                },
                error: err => {
                    this.errorMessage.set(err.error?.message);
                }
            });
    }

}
