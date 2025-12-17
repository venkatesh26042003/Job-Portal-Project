import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Application } from '../../models';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';

@Component({
  selector: 'app-applications',
  templateUrl: './applications.component.html',
  styleUrls: ['./applications.component.css']
})
export class ApplicationsComponent implements OnInit {
  jobId?: number;

  appsByJob: Application[] = [];

  currentUser: User | null = null;

  constructor(
    private api: ApiService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.currentUser;
  }

  loadByJob() {
    if (!this.jobId) return;
    this.api.getApplicationsByJob(this.jobId).subscribe({
      next: (res) => this.appsByJob = res,
      error: (err) => console.error(err)
    });
  }
}
