// ============================================================
// components/job-list/job-list.component.ts
// Fetches jobs from backend, supports live search & filters
// Demonstrates: Service injection, RxJS Subject debounce
// ============================================================

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router }                        from '@angular/router';
import { Subject }                       from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { JobService }                    from '../../services/job.service';
import { Job }                           from '../../models/job.model';

@Component({
  selector:    'app-job-list',
  templateUrl: './job-list.component.html',
  styleUrls:   ['./job-list.component.css']
})
export class JobListComponent implements OnInit, OnDestroy {
  jobs:      Job[]   = [];
  isLoading          = true;
  errorMsg           = '';
  totalJobs          = 0;

  // Filter state
  searchQuery  = '';
  locationFilter = '';
  modeFilter   = '';

  // RxJS Subject for debounced search
  private searchSubject = new Subject<string>();
  private destroy$      = new Subject<void>(); // For unsubscribing on destroy

  savedJobIds = new Set<string>(); // Track saved jobs

  constructor(private jobService: JobService, private router: Router) {}

  ngOnInit(): void {
    this.loadJobs();

    /*
     * RxJS debounce pattern:
     * Instead of making an API call on every keystroke,
     * debounceTime(400) waits 400ms after the user stops typing.
     * distinctUntilChanged() skips if the value hasn't changed.
     * This reduces unnecessary API calls significantly.
     */
    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(() => this.loadJobs());
  }

  ngOnDestroy(): void {
    // Cleanup subscriptions to prevent memory leaks
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadJobs(): void {
    this.isLoading = true;
    this.errorMsg  = '';

    this.jobService.getJobs({
      search:   this.searchQuery   || undefined,
      location: this.locationFilter || undefined,
      mode:     this.modeFilter    || undefined
    }).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        this.jobs      = res.jobs;
        this.totalJobs = res.total;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMsg  = 'Failed to load jobs. Is the backend running?';
        this.isLoading = false;
      }
    });
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchQuery);
  }

  onFilterChange(): void {
    this.loadJobs();
  }

  clearFilters(): void {
    this.searchQuery   = '';
    this.locationFilter = '';
    this.modeFilter    = '';
    this.loadJobs();
  }

  viewDetail(jobId: string): void {
    this.router.navigate(['/jobs', jobId]);
  }

  toggleSave(job: Job, event: Event): void {
    event.stopPropagation(); // Don't trigger card click

    if (this.savedJobIds.has(job.id)) {
      this.jobService.unsaveJob(job.id).subscribe(() => {
        this.savedJobIds.delete(job.id);
      });
    } else {
      this.jobService.saveJob(job.id).subscribe(() => {
        this.savedJobIds.add(job.id);
      });
    }
  }

  isSaved(jobId: string): boolean {
    return this.savedJobIds.has(jobId);
  }
}