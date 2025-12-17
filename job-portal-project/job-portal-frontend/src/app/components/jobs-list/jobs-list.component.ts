import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Job, Application, User } from '../../models';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-jobs-list',
  templateUrl: './jobs-list.component.html',
  styleUrls: ['./jobs-list.component.css']
})
export class JobsListComponent implements OnInit {
  jobs: Job[] = [];
  filteredJobs: Job[] = [];

  selectedJobId: number | null = null;
  applicantId: number | null = null;
  resumeLink = '';
  applyMessage = '';
  searchTerm = '';
  selectedResumeName = '';

  currentUser: User | null = null;

  // For employer edit/delete
  editJobModel: Job | null = null;
  editMessage = '';

  constructor(
    private api: ApiService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.currentUser;

    this.api.getJobs().subscribe({
      next: (res) => {
        this.jobs = res;
        this.filteredJobs = res;
      },
      error: (err) => console.error(err)
    });
  }

  get isUser(): boolean {
    return this.currentUser?.role === 'ROLE_USER';
  }

  get isEmployer(): boolean {
    return this.currentUser?.role === 'ROLE_EMPLOYER';
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'ROLE_ADMIN';
  }

  search() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredJobs = this.jobs.slice();
      return;
    }
    this.filteredJobs = this.jobs.filter(j =>
      j.title.toLowerCase().includes(term)
    );
  }

  selectJob(id: number) {
    this.selectedJobId = id;
    this.applyMessage = '';
  }

  onResumeSelected(event: any) {
    const file: File | null = event.target.files?.[0] ?? null;
    if (!file) {
      this.resumeLink = '';
      this.selectedResumeName = '';
      return;
    }
    this.selectedResumeName = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      this.resumeLink = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  // USER apply (no cover letter, no manual applicant id)
  apply() {
    this.applyMessage = '';

    if (!this.isUser) {
      this.applyMessage = 'Only users can apply for jobs.';
      return;
    }

    if (!this.selectedJobId) {
      this.applyMessage = 'Please select a job first.';
      return;
    }

    if (!this.currentUser || !this.currentUser.id) {
      this.applyMessage = 'User information not found. Please login again.';
      return;
    }

    if (!this.resumeLink) {
      this.applyMessage = 'Please upload your resume.';
      return;
    }

    const app: Application = {
      jobId: this.selectedJobId,
      applicantId: this.currentUser.id,
      coverLetter: '',
      resumeLink: this.resumeLink
    };

    this.api.apply(app).subscribe({
      next: () => {
        this.applyMessage = 'Applied successfully!';
        this.resumeLink = '';
        this.selectedResumeName = '';
      },
      error: (err) => {
        this.applyMessage = 'Failed to apply';
        console.error(err);
      }
    });
  }

  // EMPLOYER: start editing own job
  startEdit(job: Job) {
    if (!this.isEmployer || !this.currentUser || job.employerId !== this.currentUser.id) {
      return;
    }
    this.editJobModel = { ...job };
    this.editMessage = '';
  }

  cancelEdit() {
    this.editJobModel = null;
    this.editMessage = '';
  }

  saveEdit() {
    if (!this.editJobModel || !this.editJobModel.id) {
      return;
    }
    if (!this.isEmployer || !this.currentUser || this.editJobModel.employerId !== this.currentUser.id) {
      return;
    }

    this.editMessage = '';
    this.api.updateJob(this.editJobModel).subscribe({
      next: (updated) => {
        // update in local array
        const idx = this.jobs.findIndex(j => j.id === updated.id);
        if (idx !== -1) {
          this.jobs[idx] = updated;
        }
        this.filteredJobs = this.jobs.slice();
        this.editMessage = 'Job updated successfully.';
        this.editJobModel = null;
      },
      error: (err) => {
        console.error(err);
        this.editMessage = 'Failed to update job.';
      }
    });
  }

  deleteJob(job: Job) {
    if (!this.isEmployer || !this.currentUser || job.employerId !== this.currentUser.id) {
      return;
    }
    if (!job.id) {
      return;
    }
    if (!confirm('Delete job "' + job.title + '"?')) {
      return;
    }

    this.api.deleteJob(job.id).subscribe({
      next: () => {
        this.jobs = this.jobs.filter(j => j.id !== job.id);
        this.filteredJobs = this.jobs.slice();
      },
      error: (err) => {
        console.error(err);
        alert('Failed to delete job.');
      }
    });
  }
}
