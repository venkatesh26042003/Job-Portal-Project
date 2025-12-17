import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { LoginRequest } from '../../models';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginReq: LoginRequest = { email: '', password: '' };
  loginMessage = '';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  onLogin(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.loginMessage = '';
    this.api.login(this.loginReq).subscribe({
      next: (user) => {
        this.auth.setUser(user);
        this.loginMessage = `Logged in as ${user.name} (${user.role})`;

        // redirect based on role
        if (user.role === 'ROLE_ADMIN') {
          this.router.navigate(['/admin']);
        } else if (user.role === 'ROLE_EMPLOYER') {
          this.router.navigate(['/create-job']);
        } else {
          this.router.navigate(['/jobs']);
        }
      },
      error: (err) => {
        this.loginMessage = 'Login failed';
        console.error(err);
      }
    });
  }
}
