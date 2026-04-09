// components/job-detail/job-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JobService }             from '../../services/job.service';
import { Job }                    from '../../models/job.model';

@Component({
  selector:    'app-job-detail',
  templateUrl: './job-detail.component.html',
  styleUrls:   ['./job-detail.component.css']
})
export class JobDetailComponent implements OnInit {
  job:       Job | null = null;
  isLoading = true;
  errorMsg  = '';
  isSaved   = false;

  constructor(
    private route:      ActivatedRoute, // Reads :id from the URL
    private router:     Router,
    private jobService: JobService
  ) {}

  ngOnInit(): void {
    // ActivatedRoute lets us read URL parameters reactively
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/jobs']); return; }

    this.jobService.getJobById(id).subscribe({
      next: (res) => {
        this.job      = res.job;
        this.isLoading = false;
      },
      error: () => {
        this.errorMsg  = 'Job not found or server error.';
        this.isLoading = false;
      }
    });
  }

  applyNow(): void {
    if (this.job) {
      this.router.navigate(['/jobs', this.job.id, 'apply']);
    }
  }

  toggleSave(): void {
    if (!this.job) return;
    if (this.isSaved) {
      this.jobService.unsaveJob(this.job.id).subscribe(() => this.isSaved = false);
    } else {
      this.jobService.saveJob(this.job.id).subscribe(() => this.isSaved = true);
    }
  }

  goBack(): void {
    this.router.navigate(['/jobs']);
  }
}