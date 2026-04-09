// ============================================================
// services/job.service.ts — Job Data Service
//
// Centralises all HTTP calls for jobs.
// Components never call HttpClient directly — they use this
// service. This is the "Single Responsibility" principle.
// ============================================================

import { Injectable }   from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable }   from 'rxjs';
import { Job }          from '../models/job.model';
import { AuthService }  from './auth.service';

const API_BASE = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class JobService {

  constructor(private http: HttpClient, private auth: AuthService) {}

  // ── Build auth header ────────────────────────────────────
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  // ── Get all jobs (with optional filters) ─────────────────
  getJobs(filters?: {
    search?: string; location?: string; mode?: string;
  }): Observable<{ total: number; jobs: Job[] }> {
    let params = new HttpParams();
    if (filters?.search)   params = params.set('search',   filters.search);
    if (filters?.location) params = params.set('location', filters.location);
    if (filters?.mode)     params = params.set('mode',     filters.mode);

    return this.http.get<{ total: number; jobs: Job[] }>(
      `${API_BASE}/jobs`,
      { headers: this.getHeaders(), params }
    );
  }

  // ── Get single job detail ─────────────────────────────────
  getJobById(id: string): Observable<{ job: Job }> {
    return this.http.get<{ job: Job }>(
      `${API_BASE}/jobs/${id}`,
      { headers: this.getHeaders() }
    );
  }

  // ── Save a job ────────────────────────────────────────────
  saveJob(jobId: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${API_BASE}/jobs/save/${jobId}`,
      {},
      { headers: this.getHeaders() }
    );
  }

  // ── Unsave a job ──────────────────────────────────────────
  unsaveJob(jobId: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${API_BASE}/jobs/save/${jobId}`,
      { headers: this.getHeaders() }
    );
  }

  // ── Get saved jobs ────────────────────────────────────────
  getSavedJobs(): Observable<{ savedJobs: Job[] }> {
    return this.http.get<{ savedJobs: Job[] }>(
      `${API_BASE}/jobs/saved/list`,
      { headers: this.getHeaders() }
    );
  }
}