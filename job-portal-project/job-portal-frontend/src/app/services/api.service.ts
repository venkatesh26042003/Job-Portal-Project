import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, Job, Application, LoginRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  // AUTH
  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/api/auth/register`, user);
  }

  login(req: LoginRequest): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/api/auth/login`, req);
  }

  // JOBS
  getJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.baseUrl}/api/jobs`);
  }

  createJob(job: Job): Observable<Job> {
    return this.http.post<Job>(`${this.baseUrl}/api/jobs`, job);
  }

  updateJob(job: Job): Observable<Job> {
    return this.http.put<Job>(`${this.baseUrl}/api/jobs/${job.id}`, job);
  }

  deleteJob(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/jobs/${id}`);
  }

  // USERS (for admin)
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/api/users`);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/users/${id}`);
  }

  // APPLICATIONS
  apply(application: Application): Observable<Application> {
    return this.http.post<Application>(`${this.baseUrl}/api/applications`, application);
  }

  getApplicationsByJob(jobId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.baseUrl}/api/applications/job/${jobId}`);
  }

  getApplicationsByApplicant(applicantId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.baseUrl}/api/applications/applicant/${applicantId}`);
  }
}
