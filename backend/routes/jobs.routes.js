// ============================================================
// routes/jobs.routes.js — Job Endpoints
// GET  /api/jobs             — all jobs (with optional search/filter)
// GET  /api/jobs/:id         — single job detail
// GET  /api/jobs/saved/list  — user's saved jobs (protected)
// POST /api/jobs/save/:id    — save a job (protected)
// DELETE /api/jobs/save/:id  — unsave a job (protected)
// ============================================================

const express = require('express');
const { jobs, savedJobs } = require('../data/db');
const { verifyToken }     = require('../middleware/auth.middleware');

const router = express.Router();

// ── GET /api/jobs — List all jobs (with optional filters) ────
router.get('/', (req, res) => {
  const { search, location, mode, experience } = req.query;

  let filtered = [...jobs];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(j =>
      j.title.toLowerCase().includes(q)       ||
      j.company.toLowerCase().includes(q)     ||
      j.skills.some(s => s.toLowerCase().includes(q))
    );
  }

  if (location) {
    filtered = filtered.filter(j =>
      j.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  if (mode) {
    filtered = filtered.filter(j =>
      j.mode.toLowerCase() === mode.toLowerCase()
    );
  }

  if (experience) {
    filtered = filtered.filter(j => j.experience === experience);
  }

  res.json({ total: filtered.length, jobs: filtered });
});

// ── GET /api/jobs/saved/list (protected) — User's saved jobs ─
router.get('/saved/list', verifyToken, (req, res) => {
  const userSaved = savedJobs.filter(s => s.userId === req.user.id);
  const savedJobDetails = userSaved
    .map(s => jobs.find(j => j.id === s.jobId))
    .filter(Boolean);

  res.json({ savedJobs: savedJobDetails });
});

// ── GET /api/jobs/:id — Single job detail ───────────────────
router.get('/:id', (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found.' });
  res.json({ job });
});

// ── POST /api/jobs/save/:id (protected) — Save a job ────────
router.post('/save/:id', verifyToken, (req, res) => {
  const jobId  = req.params.id;
  const userId = req.user.id;

  const job = jobs.find(j => j.id === jobId);
  if (!job) return res.status(404).json({ message: 'Job not found.' });

  const alreadySaved = savedJobs.find(s => s.userId === userId && s.jobId === jobId);
  if (alreadySaved) {
    return res.status(409).json({ message: 'Job already saved.' });
  }

  savedJobs.push({ userId, jobId, savedAt: new Date().toISOString() });
  res.json({ message: '✅ Job saved successfully!' });
});

// ── DELETE /api/jobs/save/:id (protected) — Unsave a job ────
router.delete('/save/:id', verifyToken, (req, res) => {
  const jobId  = req.params.id;
  const userId = req.user.id;

  const index = savedJobs.findIndex(s => s.userId === userId && s.jobId === jobId);
  if (index === -1) {
    return res.status(404).json({ message: 'Saved job not found.' });
  }

  savedJobs.splice(index, 1);
  res.json({ message: '✅ Job removed from saved list.' });
});

module.exports = router;