'use strict';
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const JOB_TYPES = ['full-time', 'part-time', 'contract', 'internship', 'remote'];
const APP_STATUSES = ['pending', 'reviewed', 'shortlisted', 'interview', 'hired', 'rejected'];

function seed() {
  const now = new Date().toISOString();
  return {
    companies: [
      { id: 'comp-1', name: 'NovaTech', industry: 'Software', location: 'Bengaluru', website: 'https://novatech.example', createdAt: now },
      { id: 'comp-2', name: 'Bright Retail', industry: 'Retail', location: 'Hyderabad', website: 'https://brightretail.example', createdAt: now },
      { id: 'comp-3', name: 'Cole Logistics', industry: 'Logistics', location: 'Remote', website: 'https://colelogistics.example', createdAt: now }
    ],
    jobs: [
      { id: 'job-1', title: 'Frontend Developer', companyId: 'comp-1', company: 'NovaTech', location: 'Bengaluru', type: 'full-time', salary: 900000, description: 'Build responsive web interfaces with JavaScript.', skills: ['JavaScript', 'HTML', 'CSS'], createdAt: now, updatedAt: now },
      { id: 'job-2', title: 'Backend Developer', companyId: 'comp-1', company: 'NovaTech', location: 'Remote', type: 'remote', salary: 1200000, description: 'Build REST APIs with Node.js and Express.', skills: ['Node.js', 'Express', 'REST'], createdAt: now, updatedAt: now },
      { id: 'job-3', title: 'Store Operations Executive', companyId: 'comp-2', company: 'Bright Retail', location: 'Hyderabad', type: 'full-time', salary: 450000, description: 'Run daily store operations and inventory.', skills: ['Operations', 'Inventory'], createdAt: now, updatedAt: now },
      { id: 'job-4', title: 'Data Analyst Intern', companyId: 'comp-3', company: 'Cole Logistics', location: 'Remote', type: 'internship', salary: 300000, description: 'Analyse shipment data and build reports.', skills: ['SQL', 'Excel'], createdAt: now, updatedAt: now }
    ],
    applications: []
  };
}
function load() {
  if (!fs.existsSync(DATA_FILE)) { const d = seed(); fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); return d; }
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { const d = seed(); fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); return d; }
}
let db = load();
function save() { fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2)); }
const id = (p) => p + '-' + crypto.randomUUID().slice(0, 8);
const now = () => new Date().toISOString();
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const bad = (res, msg) => res.status(400).json({ error: msg });
const notFound = (res, what) => res.status(404).json({ error: what + ' not found' });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => res.json({ status: 'ok', service: '191-job-portal', timestamp: now() }));

// Companies
app.get('/api/companies', (req, res) => res.json({ data: db.companies, count: db.companies.length }));
app.post('/api/companies', (req, res) => {
  const { name, industry = '', location = '', website = '' } = req.body || {};
  if (!name || !String(name).trim()) return bad(res, 'name is required');
  if (db.companies.some(c => c.name.toLowerCase() === String(name).trim().toLowerCase())) return res.status(409).json({ error: 'a company with this name already exists' });
  const company = { id: id('comp'), name: String(name).trim(), industry, location, website, createdAt: now() };
  db.companies.push(company); save();
  res.status(201).json({ data: company });
});
app.get('/api/companies/:id', (req, res) => {
  const c = db.companies.find(x => x.id === req.params.id);
  if (!c) return notFound(res, 'company');
  res.json({ data: c });
});

// Jobs
function validateJob(body, partial) {
  if ((!partial || body.title !== undefined) && (!body.title || !String(body.title).trim())) return 'title is required';
  if (body.type !== undefined && !JOB_TYPES.includes(body.type)) return 'type must be one of: ' + JOB_TYPES.join(', ');
  if (body.salary !== undefined && (typeof body.salary !== 'number' || body.salary < 0)) return 'salary must be a non-negative number';
  if (body.companyId && !db.companies.some(c => c.id === body.companyId)) return 'companyId does not match an existing company';
  if (body.skills !== undefined && !Array.isArray(body.skills)) return 'skills must be an array';
  return null;
}
app.get('/api/jobs', (req, res) => {
  const q = String(req.query.search || req.query.q || '').toLowerCase().trim();
  let list = db.jobs;
  if (q) list = list.filter(j => [j.title, j.company, j.description, (j.skills || []).join(' ')].join(' ').toLowerCase().includes(q));
  if (req.query.location) list = list.filter(j => j.location.toLowerCase() === String(req.query.location).toLowerCase());
  if (req.query.type) list = list.filter(j => j.type === req.query.type);
  if (req.query.companyId) list = list.filter(j => j.companyId === req.query.companyId);
  res.json({ data: list, count: list.length });
});
app.post('/api/jobs', (req, res) => {
  const err = validateJob(req.body || {}, false);
  if (err) return bad(res, err);
  const { title, companyId = null, location = '', type = 'full-time', salary = null, description = '', skills = [] } = req.body;
  const company = companyId ? db.companies.find(c => c.id === companyId) : null;
  const job = { id: id('job'), title: String(title).trim(), companyId, company: req.body.company || (company ? company.name : ''), location, type, salary, description, skills, createdAt: now(), updatedAt: now() };
  db.jobs.push(job); save();
  res.status(201).json({ data: job });
});
app.get('/api/jobs/:id', (req, res) => {
  const j = db.jobs.find(x => x.id === req.params.id);
  if (!j) return notFound(res, 'job');
  res.json({ data: j });
});
function updateJob(req, res) {
  const j = db.jobs.find(x => x.id === req.params.id);
  if (!j) return notFound(res, 'job');
  const err = validateJob(req.body || {}, true);
  if (err) return bad(res, err);
  for (const k of ['title', 'companyId', 'company', 'location', 'type', 'salary', 'description', 'skills']) if (req.body[k] !== undefined) j[k] = req.body[k];
  if (req.body.companyId && req.body.company === undefined) { const c = db.companies.find(x => x.id === j.companyId); if (c) j.company = c.name; }
  j.updatedAt = now(); save(); res.json({ data: j });
}
app.put('/api/jobs/:id', updateJob);
app.patch('/api/jobs/:id', updateJob);
app.delete('/api/jobs/:id', (req, res) => {
  const i = db.jobs.findIndex(x => x.id === req.params.id);
  if (i === -1) return notFound(res, 'job');
  const [removed] = db.jobs.splice(i, 1); save();
  res.json({ data: removed, message: 'job deleted' });
});

// Applications
app.post('/api/jobs/:id/apply', (req, res) => {
  const job = db.jobs.find(x => x.id === req.params.id);
  if (!job) return notFound(res, 'job');
  const body = req.body || {};
  const applicantName = body.applicantName || body.name;
  const { email, phone = '', coverLetter = '', resumeUrl = '' } = body;
  if (!applicantName || !String(applicantName).trim()) return bad(res, 'applicantName is required');
  if (!isEmail(email)) return bad(res, 'a valid email is required');
  if (db.applications.some(a => a.jobId === job.id && a.email.toLowerCase() === email.toLowerCase())) return res.status(409).json({ error: 'this email has already applied to this job' });
  const application = { id: id('app'), jobId: job.id, jobTitle: job.title, applicantName: String(applicantName).trim(), email, phone, coverLetter, resumeUrl, status: 'pending', createdAt: now(), updatedAt: now() };
  db.applications.push(application); save();
  res.status(201).json({ data: application });
});
app.get('/api/applications', (req, res) => {
  let list = [...db.applications].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (req.query.status) list = list.filter(a => a.status === req.query.status);
  if (req.query.jobId) list = list.filter(a => a.jobId === req.query.jobId);
  res.json({ data: list, count: list.length });
});
app.get('/api/applications/:id', (req, res) => {
  const a = db.applications.find(x => x.id === req.params.id);
  if (!a) return notFound(res, 'application');
  res.json({ data: a });
});
app.patch('/api/applications/:id/status', (req, res) => {
  const a = db.applications.find(x => x.id === req.params.id);
  if (!a) return notFound(res, 'application');
  const { status } = req.body || {};
  if (!APP_STATUSES.includes(status)) return bad(res, 'status must be one of: ' + APP_STATUSES.join(', '));
  a.status = status; a.updatedAt = now(); save();
  res.json({ data: a });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'route not found' }));
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid JSON body' });
  res.status(500).json({ error: 'internal server error' });
});
app.listen(PORT, () => console.log('191-job-portal listening on port ' + PORT));
