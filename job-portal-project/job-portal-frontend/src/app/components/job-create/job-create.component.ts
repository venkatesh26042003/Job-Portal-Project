import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Job } from '../../models';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';

@Component({
  selector: 'app-job-create',
  templateUrl: './job-create.component.html',
  styleUrls: ['./job-create.component.css']
})
export class JobCreateComponent implements OnInit {
  job: Job = {
    title: '',
    description: '',
    location: '',
    skills: '',
    salary: 0,
    employerId: 0
  };

  message = '';
  currentUser: User | null = null;

  constructor(
    private api: ApiService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.currentUser;
    if (this.currentUser && this.currentUser.id) {
      this.job.employerId = this.currentUser.id;
    }
  }

  onSubmit(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (!this.job.employerId) {
      this.message = 'Employer id not found. Please login as employer.';
      return;
    }

    this.message = '';
    this.api.createJob(this.job).subscribe({
      next: (res) => {
        this.message = 'Job created with id ' + res.id;
        this.job.title = '';
        this.job.description = '';
        this.job.location = '';
        this.job.skills = '';
        this.job.salary = 0;
        // employerId remains same for this logged-in employer
      },
      error: (err) => {
        this.message = 'Failed to create job';
        console.error(err);
      }
    });
  }
}
