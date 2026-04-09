// ============================================================
// services/application.service.ts — Application Data Service
// ============================================================

import { Injectable }  from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable }  from 'rxjs';
import { Application, DashboardStats } from '../models/job.model';
import { AuthService } from './auth.service';

const API_BASE = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class ApplicationService {

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  // ── Apply to a job ────────────────────────────────────────
  applyToJob(jobId: string, data: {
    coverLetter: string; resumeLink: string;
  }): Observable<{ message: string; application: Application }> {
    return this.http.post<{ message: string; application: Application }>(
      `${API_BASE}/applications/apply/${jobId}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  // ── Get my applications ───────────────────────────────────
  getMyApplications(): Observable<{ applications: Application[] }> {
    return this.http.get<{ applications: Application[] }>(
      `${API_BASE}/applications/my`,
      { headers: this.getHeaders() }
    );
  }

  // ── Get dashboard stats ───────────────────────────────────
  getStats(): Observable<{ stats: DashboardStats }> {
    return this.http.get<{ stats: DashboardStats }>(
      `${API_BASE}/applications/stats`,
      { headers: this.getHeaders() }
    );
  }

  // ── Withdraw application ──────────────────────────────────
  withdrawApplication(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${API_BASE}/applications/${id}`,
      { headers: this.getHeaders() }
    );
  }
}