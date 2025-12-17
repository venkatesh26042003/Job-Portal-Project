import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { User } from './models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Job Portal';
  currentUser: User | null = null;

  constructor(private auth: AuthService) {
    this.auth.currentUser$.subscribe(u => this.currentUser = u);
  }

  get role(): string | undefined {
    return this.currentUser?.role;
  }

  logout() {
    this.auth.clearUser();
  }
}
