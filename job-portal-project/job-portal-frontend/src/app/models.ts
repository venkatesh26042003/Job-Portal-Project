export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role?: string;
}

export interface Job {
  id?: number;
  title: string;
  description: string;
  location: string;
  skills: string;
  salary: number;
  employerId: number;
}

export interface Application {
  id?: number;
  jobId: number;
  applicantId: number;
  applicantName?: string;
  applicantEmail?: string;
  coverLetter: string;
  resumeLink: string;
  appliedAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
