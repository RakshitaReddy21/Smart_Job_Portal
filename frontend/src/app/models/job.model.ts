// ============================================================
// models/job.model.ts — TypeScript Interfaces
// Using interfaces enforces type safety across the app
// ============================================================

export interface Job {
  id:              string;
  title:           string;
  company:         string;
  location:        string;
  type:            string;        // 'Full-time' | 'Part-time' | 'Contract'
  mode:            string;        // 'Remote' | 'Hybrid' | 'Work From Office'
  salary:          string;
  experience:      string;
  skills:          string[];
  description:     string;
  responsibilities: string[];
  postedAt:        string;
  deadline:        string;
  logo:            string;        // 2-letter abbreviation for avatar
  color:           string;        // brand color for the card
}

export interface User {
  id:       string;
  name:     string;
  email:    string;
  phone?:   string;
  location?: string;
  skills?:  string[];
}

export interface Application {
  id:          string;
  userId:      string;
  jobId:       string;
  jobTitle:    string;
  company:     string;
  location:    string;
  coverLetter: string;
  resumeLink:  string;
  status:      'Under Review' | 'Shortlisted' | 'Selected' | 'Rejected';
  appliedAt:   string;
  job?:        Job;
}

export interface DashboardStats {
  totalApplied:       number;
  underReview:        number;
  shortlisted:        number;
  selected:           number;
  rejected:           number;
  totalJobsAvailable: number;
}

export interface AuthResponse {
  message: string;
  token:   string;
  user:    User;
}