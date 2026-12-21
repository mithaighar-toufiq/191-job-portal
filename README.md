# #191 Job Portal - Advanced

**RozgaarSetu** - a job portal in plain HTML, CSS, and JavaScript. Open `index.html` directly in a browser (file:// works). No server, no CDN, no external assets, fonts, images, or APIs. Company avatars are generated initials with deterministic colours.

Built by MITHAIGHAR TOUFIQ

## Honesty note - demo portal

This is a **demo job portal with sample job listings and sample companies**. These are not real vacancies, no employer receives your application, and no interview or job offer happens here. Application statuses are simulated by you for practice. Applications and jobs you post stay in this browser only. A banner at the top of the page and the footer repeat this.

## Features

- 18 sample jobs across Indian cities, Remote, and Hybrid roles: engineering, design, data, marketing, operations, support, finance, and HR, covering Full-time, Part-time, Internship, and Contract types
- Salary shown in INR LPA (lakh per annum) with an approximate monthly figure in the job detail view
- Filters: search across title, company, skills, and place; location/mode; job type; category; experience band (fresher friendly, 1-4 years, 4+ years, matched by range overlap); minimum salary slider in LPA stops; saved-only; sorting by newest, salary, or title; one-click filter reset
- Job detail modal with location, experience, category, openings, posted age, skills, and full description
- Save/unsave jobs from the list or the detail view, persisted across reloads
- Apply form with validation: name, email format, 10-digit Indian mobile starting with 6-9, current city, experience years (0 for fresher), optional expected salary, optional resume URL format, and a cover note of at least 20 characters
- Duplicate protection: you cannot apply twice to the same job while an application is active; withdrawing or a simulated rejection lets you apply again
- My Applications tracker: simulate status changes (Applied, Shortlisted, Interview, Offer (demo), Rejected), withdraw an application, delete it, or clear all; clearly labelled as simulated
- Post a Job (demo employer): add your own job with validation (title, company, place, openings, experience range with min not above max, annual salary range with a sanity check that catches LPA-vs-full-figure mistakes, at least 2 skills, description length); your jobs appear in Find Jobs, can be edited with a prefilled form, show how many demo applications they received, and can be deleted
- Header stats: open jobs, companies, your applications, saved jobs
- All user-entered text is HTML-escaped before rendering
- Persistence in localStorage (your jobs, saved jobs, applications), guarded with try/catch so the page still runs where storage is unavailable; stored data is shape-validated on load
- Responsive layout for phone and desktop

## How to run

Double-click `index.html`, or open it with any modern browser. Everything works offline.

## Architecture

- `index.html` - page structure: header stats, demo banner, three tabs (Find Jobs, My Applications, Post a Job), job detail modal shell, footer credit
- `style.css` - blue and amber theme; job cards, filter bar, application tracker, modal; responsive breakpoints
- `script.js` - single IIFE: seed jobs, salary formatting, filter/sort logic, saved jobs, apply flow with duplicate protection, application status simulation, employer post/edit/delete flow, guarded localStorage persistence

## Honest limits

- Sample data only: jobs, companies, and salaries are invented for demonstration
- No real employer accounts, resume upload or parsing, interview scheduling, or notifications; the resume field only stores a link you paste
- Experience-band and minimum-salary filters match on range overlap and maximum salary respectively, so a wide salary band can surface under a high minimum-salary filter
- Everything lives in this browser's localStorage; clearing browser data removes applications, saved jobs, and your postings
