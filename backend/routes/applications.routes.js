// ============================================================
// routes/applications.routes.js — Job Application Endpoints
// POST   /api/applications/apply/:jobId  — Apply to a job (protected)
// GET    /api/applications/my            — My applications (protected)
// DELETE /api/applications/:id           — Withdraw application (protected)
// GET    /api/applications/stats         — Dashboard stats (protected)
// ============================================================

const express = require('express');
const { v4: uuidv4 }   = require('uuid');
const { applications, jobs, users } = require('../data/db');
const { verifyToken }  = require('../middleware/auth.middleware');

const router = express.Router();

// ── POST /api/applications/apply/:jobId — Apply to a job ────
router.post('/apply/:jobId', verifyToken, (req, res) => {
  const jobId  = req.params.jobId;
  const userId = req.user.id;

  // Validate job exists
  const job = jobs.find(j => j.id === jobId);
  if (!job) return res.status(404).json({ message: 'Job not found.' });

  // Prevent duplicate application
  const alreadyApplied = applications.find(
    a => a.userId === userId && a.jobId === jobId
  );
  if (alreadyApplied) {
    return res.status(409).json({ message: 'You have already applied to this job.' });
  }

  const { coverLetter, resumeLink } = req.body;

  const newApplication = {
    id:          uuidv4(),
    userId,
    jobId,
    jobTitle:    job.title,
    company:     job.company,
    location:    job.location,
    coverLetter: coverLetter || '',
    resumeLink:  resumeLink  || '',
    status:      'Under Review',   // Under Review → Shortlisted → Selected / Rejected
    appliedAt:   new Date().toISOString()
  };

  applications.push(newApplication);

  res.status(201).json({
    message: '✅ Application submitted successfully!',
    application: newApplication
  });
});

// ── GET /api/applications/my — User's applications ──────────
router.get('/my', verifyToken, (req, res) => {
  const userId = req.user.id;

  const myApplications = applications
    .filter(a => a.userId === userId)
    .map(a => {
      const job = jobs.find(j => j.id === a.jobId);
      return { ...a, job: job || null };
    })
    .sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));

  res.json({ applications: myApplications });
});

// ── GET /api/applications/stats — Dashboard statistics ───────
router.get('/stats', verifyToken, (req, res) => {
  const userId = req.user.id;

  const myApps = applications.filter(a => a.userId === userId);

  const stats = {
    totalApplied:    myApps.length,
    underReview:     myApps.filter(a => a.status === 'Under Review').length,
    shortlisted:     myApps.filter(a => a.status === 'Shortlisted').length,
    selected:        myApps.filter(a => a.status === 'Selected').length,
    rejected:        myApps.filter(a => a.status === 'Rejected').length,
    totalJobsAvailable: jobs.length
  };

  res.json({ stats });
});

// ── DELETE /api/applications/:id — Withdraw application ──────
router.delete('/:id', verifyToken, (req, res) => {
  const appId  = req.params.id;
  const userId = req.user.id;

  const index = applications.findIndex(
    a => a.id === appId && a.userId === userId
  );

  if (index === -1) {
    return res.status(404).json({ message: 'Application not found.' });
  }

  applications.splice(index, 1);
  res.json({ message: '✅ Application withdrawn.' });
});

module.exports = router;