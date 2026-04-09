// ============================================================
// components/dashboard/dashboard.component.ts
// Shows stats, applied jobs list, user profile section
// ============================================================

import { Component, OnInit } from '@angular/core';
import { AuthService }        from '../../services/auth.service';
import { ApplicationService } from '../../services/application.service';
import { JobService }         from '../../services/job.service';
import { Application, DashboardStats, Job, User } from '../../models/job.model';

@Component({
  selector:    'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls:   ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  stats: DashboardStats    = { totalApplied: 0, underReview: 0, shortlisted: 0, selected: 0, rejected: 0, totalJobsAvailable: 0 };
  applications: Application[] = [];
  savedJobs:    Job[]          = [];

  isLoadingApps   = true;
  isLoadingSaved  = true;
  activeTab: 'applications' | 'saved' = 'applications';

  constructor(
    private auth:    AuthService,
    private appSvc:  ApplicationService,
    private jobSvc:  JobService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();
    this.loadStats();
    this.loadApplications();
    this.loadSavedJobs();
  }

  loadStats(): void {
    this.appSvc.getStats().subscribe({
      next: (res) => { this.stats = res.stats; }
    });
  }

  loadApplications(): void {
    this.isLoadingApps = true;
    this.appSvc.getMyApplications().subscribe({
      next: (res) => {
        this.applications  = res.applications;
        this.isLoadingApps = false;
      },
      error: () => { this.isLoadingApps = false; }
    });
  }

  loadSavedJobs(): void {
    this.isLoadingSaved = true;
    this.jobSvc.getSavedJobs().subscribe({
      next: (res) => {
        this.savedJobs     = res.savedJobs;
        this.isLoadingSaved = false;
      },
      error: () => { this.isLoadingSaved = false; }
    });
  }

  withdraw(appId: string): void {
    if (!confirm('Withdraw this application?')) return;
    this.appSvc.withdrawApplication(appId).subscribe({
      next: () => {
        this.applications = this.applications.filter(a => a.id !== appId);
        this.stats.totalApplied--;
      }
    });
  }

  unsaveJob(jobId: string): void {
    this.jobSvc.unsaveJob(jobId).subscribe({
      next: () => { this.savedJobs = this.savedJobs.filter(j => j.id !== jobId); }
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Under Review': 'status-review',
      'Shortlisted':  'status-shortlisted',
      'Selected':     'status-selected',
      'Rejected':     'status-rejected'
    };
    return map[status] || '';
  }

  get initials(): string {
    const name = this.currentUser?.name || '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  setTab(tab: 'applications' | 'saved'): void {
    this.activeTab = tab;
  }
}