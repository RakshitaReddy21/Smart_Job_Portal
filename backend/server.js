// ============================================================
// server.js — PrepSmart AI Lite | Express Entry Point
// ============================================================

const express = require('express');
const cors    = require('cors');

const authRoutes        = require('./routes/auth.routes');
const jobRoutes         = require('./routes/jobs.routes');
const applicationRoutes = require('./routes/applications.routes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
const cors = require('cors');
app.use(cors());
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────
app.use('/api/auth',         authRoutes);
app.use('/api/jobs',         jobRoutes);
app.use('/api/applications', applicationRoutes);

// ── Health check ────────────────────────────────────────────
app.get('/', (_req, res) => res.json({ message: '✅ PrepSmart API is running!' }));

// ── 404 handler ─────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

// ── Global error handler ────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Server Error:', err.message);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
