import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { User } from '../../models';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: User = { name: '', email: '', password: '', role: 'ROLE_USER' };
  message = '';
  submitting = false;

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  onSubmit(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.message = '';
    this.submitting = true;

    this.api.register(this.user).subscribe({
      next: () => {
        this.submitting = false;
        this.message = 'Registered successfully. Redirecting to login...';
        // clear password before navigating
        this.user.password = '';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 800);
      },
      error: (err) => {
        this.submitting = false;
        this.message = 'Registration failed';
        console.error(err);
      }
    });
  }
}
