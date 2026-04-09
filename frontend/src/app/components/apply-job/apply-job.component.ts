// components/apply-job/apply-job.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router }             from '@angular/router';
import { JobService }                         from '../../services/job.service';
import { ApplicationService }                 from '../../services/application.service';
import { Job }                                from '../../models/job.model';

@Component({
  selector:    'app-apply-job',
  templateUrl: './apply-job.component.html',
  styleUrls:   ['./apply-job.component.css']
})
export class ApplyJobComponent implements OnInit {
  applyForm!: FormGroup;
  job: Job | null  = null;
  isLoading        = true;
  isSubmitting     = false;
  successMsg       = '';
  errorMsg         = '';

  constructor(
    private fb:          FormBuilder,
    private route:       ActivatedRoute,
    private router:      Router,
    private jobService:  JobService,
    private appService:  ApplicationService
  ) {}

  ngOnInit(): void {
    const jobId = this.route.snapshot.paramMap.get('id');
    if (!jobId) { this.router.navigate(['/jobs']); return; }

    // Load job info for display
    this.jobService.getJobById(jobId).subscribe({
      next: (res) => { this.job = res.job; this.isLoading = false; },
      error: ()   => { this.errorMsg = 'Could not load job.'; this.isLoading = false; }
    });

    // Build application form
    this.applyForm = this.fb.group({
      coverLetter: ['', [Validators.required, Validators.minLength(50)]],
      resumeLink:  ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
    });
  }

  get coverLetter() { return this.applyForm.get('coverLetter')!; }
  get resumeLink()  { return this.applyForm.get('resumeLink')!;  }

  get charCount(): number { return this.coverLetter.value?.length || 0; }

  onSubmit(): void {
    if (this.applyForm.invalid) { this.applyForm.markAllAsTouched(); return; }
    if (!this.job) return;

    this.isSubmitting = true;
    this.errorMsg     = '';

    this.appService.applyToJob(this.job.id, this.applyForm.value).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.successMsg   = res.message;
        // Redirect to dashboard after 2 seconds
        setTimeout(() => this.router.navigate(['/dashboard']), 2000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMsg     = err.error?.message || 'Application failed. Please try again.';
      }
    });
  }

  goBack(): void {
    if (this.job) this.router.navigate(['/jobs', this.job.id]);
    else this.router.navigate(['/jobs']);
  }
}