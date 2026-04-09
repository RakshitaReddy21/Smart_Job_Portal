// ============================================================
// data/db.js — In-memory mock database (JSON-based)
// In production replace this with MongoDB / PostgreSQL
// ============================================================

// ── Users ────────────────────────────────────────────────────
// Passwords stored as bcrypt hashes (plain text shown in comments)
const users = [
  {
    id: 'u001',
    name: 'Arjun Mehta',
    email: 'arjun@demo.com',
    // password: demo123
    password: '$2a$10$yxnMZM0dBb6AmIGKAxso/.WHGY/ZGs5oPxhCldFORZBttmdUQ/P2m',
    phone: '9876543210',
    skills: ['JavaScript', 'Angular', 'Node.js'],
    location: 'Hyderabad',
    createdAt: '2024-01-10'
  }
];

// ── Jobs ─────────────────────────────────────────────────────
const jobs = [
  {
    id: 'j001',
    title: 'Frontend Developer (Angular)',
    company: 'TechCorp Solutions',
    location: 'Hyderabad',
    type: 'Full-time',
    mode: 'Hybrid',
    salary: '6-10 LPA',
    experience: '1-3 Years',
    skills: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'CSS'],
    description: 'We are looking for an Angular developer to build scalable web applications for our fintech platform.',
    responsibilities: [
      'Build reusable Angular components',
      'Integrate REST APIs with services',
      'Write unit tests using Jasmine',
      'Collaborate with UI/UX designers'
    ],
    postedAt: '2025-01-10',
    deadline: '2025-02-15',
    logo: 'TC',
    color: '#4f46e5'
  },
  {
    id: 'j002',
    title: 'Backend Developer (Node.js)',
    company: 'InnovateSoft',
    location: 'Bangalore',
    type: 'Full-time',
    mode: 'Remote',
    salary: '8-14 LPA',
    experience: '2-4 Years',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    description: 'Join our backend team to design and implement robust APIs for our SaaS product used by 50,000+ users.',
    responsibilities: [
      'Design RESTful APIs',
      'Implement authentication (JWT)',
      'Optimize database queries',
      'Write API documentation'
    ],
    postedAt: '2025-01-12',
    deadline: '2025-02-20',
    logo: 'IS',
    color: '#059669'
  },
  {
    id: 'j003',
    title: 'Full Stack Developer',
    company: 'StartupX',
    location: 'Pune',
    type: 'Full-time',
    mode: 'Work From Office',
    salary: '10-18 LPA',
    experience: '3-5 Years',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    description: 'Be an early engineer at StartupX — build features end-to-end and shape our technical culture.',
    responsibilities: [
      'Own features from design to deployment',
      'Mentor junior developers',
      'Participate in architecture decisions',
      'Set up CI/CD pipelines'
    ],
    postedAt: '2025-01-14',
    deadline: '2025-02-28',
    logo: 'SX',
    color: '#dc2626'
  },
  {
    id: 'j004',
    title: 'Data Analyst',
    company: 'Analytics Hub',
    location: 'Chennai',
    type: 'Full-time',
    mode: 'Hybrid',
    salary: '5-9 LPA',
    experience: '0-2 Years',
    skills: ['Python', 'SQL', 'Power BI', 'Excel'],
    description: 'Analyze complex datasets to help our clients make data-driven business decisions.',
    responsibilities: [
      'Build dashboards in Power BI',
      'Write complex SQL queries',
      'Present insights to stakeholders',
      'Maintain data pipelines'
    ],
    postedAt: '2025-01-15',
    deadline: '2025-03-01',
    logo: 'AH',
    color: '#d97706'
  },
  {
    id: 'j005',
    title: 'DevOps Engineer',
    company: 'CloudNine Systems',
    location: 'Mumbai',
    type: 'Full-time',
    mode: 'Remote',
    salary: '12-20 LPA',
    experience: '3-6 Years',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
    description: 'Build and maintain our cloud infrastructure serving millions of requests per day.',
    responsibilities: [
      'Manage AWS infrastructure',
      'Set up Kubernetes clusters',
      'Automate deployments with CI/CD',
      'Monitor system performance'
    ],
    postedAt: '2025-01-16',
    deadline: '2025-03-10',
    logo: 'CN',
    color: '#7c3aed'
  },
  {
    id: 'j006',
    title: 'Python Developer (ML/AI)',
    company: 'AI Ventures',
    location: 'Hyderabad',
    type: 'Full-time',
    mode: 'Hybrid',
    salary: '15-25 LPA',
    experience: '2-5 Years',
    skills: ['Python', 'TensorFlow', 'scikit-learn', 'FastAPI', 'SQL'],
    description: 'Build and deploy machine learning models that power our recommendation engine.',
    responsibilities: [
      'Train and evaluate ML models',
      'Deploy models as REST APIs',
      'Optimize model performance',
      'Collaborate with data scientists'
    ],
    postedAt: '2025-01-18',
    deadline: '2025-03-15',
    logo: 'AV',
    color: '#0891b2'
  }
];

// ── Applications ─────────────────────────────────────────────
const applications = [];

// ── Saved Jobs ───────────────────────────────────────────────
const savedJobs = [];

module.exports = { users, jobs, applications, savedJobs };