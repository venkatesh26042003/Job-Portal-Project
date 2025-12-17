import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { User } from '../../models';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.css']
})
export class AdminUsersComponent implements OnInit {
  allUsers: User[] = [];
  normalUsers: User[] = [];
  employers: User[] = [];
  loading = false;
  message = '';

  constructor(
    private api: ApiService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.api.getUsers().subscribe({
      next: (users) => {
        this.allUsers = users;
        this.normalUsers = users.filter(u => u.role === 'ROLE_USER');
        this.employers = users.filter(u => u.role === 'ROLE_EMPLOYER');
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.message = 'Failed to load users';
      }
    });
  }

  deleteUser(user: User) {
    if (!user.id) {
      return;
    }
    if (!confirm('Delete user ' + user.name + '?')) {
      return;
    }

    this.api.deleteUser(user.id).subscribe({
      next: () => {
        this.message = 'Deleted ' + user.name;
        this.loadUsers();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Failed to delete user';
      }
    });
  }
}
