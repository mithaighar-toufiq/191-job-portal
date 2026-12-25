# 191 Job Portal

Jobs, companies and candidate applications with status tracking.

Express REST API backend with a JSON file store (`data.json`, auto-created with seed data on first run). No external database required. The frontend in `public/` is served by the same server.

## Run

```bash
npm install
npm start
```

The server listens on `process.env.PORT` (default `3000`). Open `http://localhost:3000` for the frontend.

## API Endpoints

- `GET /health` - health check
- `GET /api/companies` - list companies
- `POST /api/companies` - create company (unique name required)
- `GET /api/companies/:id` - get one company
- `GET /api/jobs` - list jobs (supports `?search=`, `?location=`, `?type=`, `?companyId=`)
- `POST /api/jobs` - create job (title required; type: full-time, part-time, contract, internship, remote)
- `GET /api/jobs/:id` - get one job
- `PUT /api/jobs/:id` - update job
- `PATCH /api/jobs/:id` - partially update job
- `DELETE /api/jobs/:id` - delete job
- `POST /api/jobs/:id/apply` - apply to a job (applicantName and valid email required; one application per email per job)
- `GET /api/applications` - list applications (supports `?status=` and `?jobId=`)
- `GET /api/applications/:id` - get one application
- `PATCH /api/applications/:id/status` - set status: pending, reviewed, shortlisted, interview, hired, rejected

## Notes

- Salary is a plain number in INR per year. Seeded with 3 companies and 4 jobs.
- Responses use `{ "data": ... }` on success and `{ "error": "..." }` with a proper HTTP status code on failure.
- `data.json` and `node_modules` are gitignored. Delete `data.json` to reset to seed data.

Built by MITHAIGHAR TOUFIQ
