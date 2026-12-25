"use strict";
(function () {
  var STORE_KEY = "rozgaar191-v1";
  var PLACES = ["Remote", "Hybrid - Bengaluru", "Bengaluru", "Hyderabad", "Pune", "Mumbai", "Chennai", "Delhi NCR", "Ahmedabad", "Kochi", "Jaipur", "Lucknow"];
  var CATEGORIES = ["Engineering", "Design", "Data", "Marketing", "Operations", "Support", "Finance", "Human Resources"];
  var SALARY_STOPS_LPA = [0, 3, 5, 7, 10, 15, 20, 30, 40];
  var STATUSES = ["Applied", "Shortlisted", "Interview", "Offer (demo)", "Rejected"];
  /* Sample jobs and invented companies. Not real vacancies. */
  var SEED = [
    ["j01", "Frontend Developer (React)", "PixelNest Labs", "Hybrid - Bengaluru", "Full-time", "Engineering", 1, 3, 600000, 900000, ["React", "JavaScript", "CSS", "REST APIs"], 1, 3, "Build customer-facing web apps with a small product team. You will own features end to end, review code, and work with designers on responsive interfaces."],
    ["j02", "Backend Developer (Node.js)", "CloudKendra", "Remote", "Full-time", "Engineering", 2, 5, 1000000, 1600000, ["Node.js", "PostgreSQL", "Redis", "Docker"], 2, 2, "Design and scale APIs for a SaaS platform serving Indian SMBs. Strong SQL and debugging skills matter more than framework trivia."],
    ["j03", "Full Stack Developer", "StartHub India", "Bengaluru", "Full-time", "Engineering", 0, 2, 500000, 800000, ["JavaScript", "React", "Node.js", "MongoDB"], 0, 4, "Early-stage startup role across frontend and backend. Freshers with strong projects are welcome; mentorship from senior engineers included."],
    ["j04", "UI/UX Designer", "DesignDukaan", "Remote", "Full-time", "Design", 1, 4, 550000, 950000, ["Figma", "Design Systems", "Prototyping", "User Research"], 3, 1, "Design web and mobile experiences for retail clients. Portfolio with real product work required."],
    ["j05", "Data Analyst", "MetricMitra", "Hyderabad", "Full-time", "Data", 1, 3, 600000, 1000000, ["SQL", "Excel", "Python", "Power BI"], 4, 2, "Turn product and sales data into dashboards and weekly insights for business teams."],
    ["j06", "Machine Learning Engineer", "AlgoAgri", "Pune", "Full-time", "Data", 3, 6, 1600000, 2600000, ["Python", "PyTorch", "MLOps", "Computer Vision"], 5, 1, "Build crop-health vision models deployed on edge devices across farm networks."],
    ["j07", "Digital Marketing Executive", "GrowthGully", "Mumbai", "Full-time", "Marketing", 0, 2, 350000, 550000, ["SEO", "Google Ads", "Content", "Analytics"], 2, 3, "Run SEO and paid campaigns for D2C brands. Freshers with internship experience can apply."],
    ["j08", "Content Writer (Hindi and English)", "Katha Media", "Remote", "Part-time", "Marketing", 0, 2, 240000, 360000, ["Hindi Writing", "English Writing", "SEO Basics"], 6, 2, "Write blog posts and product copy in Hindi and English, 25 hours a week."],
    ["j09", "Customer Support Associate", "SevaSupport", "Chennai", "Full-time", "Support", 0, 1, 280000, 400000, ["English", "Tamil", "CRM Tools", "Patience"], 1, 10, "Voice and chat support for a fintech app. Rotational shifts with weekly offs."],
    ["j10", "Operations Manager", "LogiBharat", "Delhi NCR", "Full-time", "Operations", 4, 8, 1200000, 1800000, ["Warehouse Ops", "Team Management", "Excel", "Vendor Management"], 7, 1, "Own a fulfilment centre of 60 staff, SLA targets, and vendor contracts."],
    ["j11", "Accountant (Tally and GST)", "HisabKitab Services", "Ahmedabad", "Full-time", "Finance", 1, 4, 360000, 540000, ["Tally Prime", "GST Filing", "Excel", "TDS"], 3, 2, "Maintain books, GST returns, and payroll for SME clients."],
    ["j12", "HR Recruiter", "TalentTadka", "Jaipur", "Full-time", "Human Resources", 1, 3, 400000, 650000, ["Sourcing", "Screening", "LinkedIn", "ATS"], 5, 2, "End-to-end hiring for IT and non-IT roles across India."],
    ["j13", "Android Developer (Kotlin)", "AppAdda", "Kochi", "Full-time", "Engineering", 2, 4, 900000, 1400000, ["Kotlin", "Jetpack Compose", "REST APIs", "Play Store Releases"], 2, 2, "Ship features for a consumer app with 5 lakh downloads."],
    ["j14", "QA Engineer (Manual and Automation)", "TestTantra", "Remote", "Contract", "Engineering", 1, 3, 500000, 750000, ["Selenium", "API Testing", "Jira", "JavaScript"], 4, 3, "Six-month contract, extension likely. Own regression suites for a banking client."],
    ["j15", "Web Development Intern", "PixelNest Labs", "Remote", "Internship", "Engineering", 0, 0, 180000, 300000, ["HTML", "CSS", "JavaScript", "Git"], 0, 5, "Six-month remote internship with a mentor, real tickets, and a pre-placement offer review at the end. Stipend shown as annual equivalent."],
    ["j16", "Senior Product Manager", "CloudKendra", "Hybrid - Bengaluru", "Full-time", "Operations", 5, 9, 2800000, 4200000, ["Roadmaps", "Analytics", "B2B SaaS", "Stakeholder Management"], 8, 1, "Own the billing product line end to end with engineering and design partners."],
    ["j17", "Field Sales Executive", "LogiBharat", "Lucknow", "Full-time", "Marketing", 0, 3, 300000, 500000, ["Field Sales", "Hindi", "Two-Wheeler Licence", "CRM"], 6, 6, "Onboard local retailers to a logistics platform. Incentives over fixed pay."],
    ["j18", "DevOps Engineer", "InfraSetu", "Remote", "Full-time", "Engineering", 3, 6, 1500000, 2400000, ["AWS", "Kubernetes", "Terraform", "CI/CD"], 9, 1, "Run multi-region infrastructure with strong cost and reliability ownership."]
  ].map(function (r) {
    return {
      id: r[0], title: r[1], company: r[2], place: r[3], type: r[4], cat: r[5],
      expMin: r[6], expMax: r[7], salMin: r[8], salMax: r[9], skills: r[10],
      postedDays: r[11], openings: r[12], desc: r[13], own: false
    };
  });

  var state = { own: [], saved: [], applications: [] };
  var ui = { search: "", place: "All", type: "All", cat: "All", exp: "any", salaryIdx: 0, sort: "newest", savedOnly: false, editingId: null, modalId: null };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rs(n) { return "Rs." + Math.round(n).toLocaleString("en-IN"); }
  function lpa(n) {
    var v = n / 100000;
    return (Math.round(v * 10) / 10).toString().replace(/\.0$/, "");
  }
  function formatSalary(j) { return "Rs." + lpa(j.salMin) + " - " + lpa(j.salMax) + " LPA"; }
  function expLabel(j) {
    if (j.expMax === 0) return "Fresher";
    return j.expMin + " - " + j.expMax + " years";
  }
  function postedLabel(j) {
    if (j.postedDays === 0) return "Posted today";
    if (j.postedDays === 1) return "Posted 1 day ago";
    return "Posted " + j.postedDays + " days ago";
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: run in memory */ }
  }
  function validJob(j) {
    return j && typeof j.id === "string" && typeof j.title === "string" && typeof j.company === "string" &&
      j.salMin > 0 && j.salMax >= j.salMin && Array.isArray(j.skills);
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object") return;
      if (Array.isArray(d.own)) state.own = d.own.filter(validJob);
      if (Array.isArray(d.saved)) state.saved = d.saved.filter(function (x) { return typeof x === "string"; });
      if (Array.isArray(d.applications)) state.applications = d.applications.filter(function (a) { return a && a.id && a.jobTitle; });
    } catch (e) { /* corrupted storage: start fresh */ }
  }
  function jobs() { return state.own.concat(SEED); }
  function findJob(id) {
    var all = jobs();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function isSaved(id) { return state.saved.indexOf(id) >= 0; }
  function toggleSaved(id) {
    var i = state.saved.indexOf(id);
    if (i >= 0) state.saved.splice(i, 1); else state.saved.push(id);
    save(); renderAll();
  }
  function activeApplication(jobId) {
    return state.applications.filter(function (a) {
      return a.jobId === jobId && a.status !== "Withdrawn" && a.status !== "Rejected";
    })[0] || null;
  }
  function expMatches(j, band) {
    if (band === "fresher") return j.expMin <= 1;
    if (band === "mid") return j.expMin <= 4 && j.expMax >= 1;
    if (band === "senior") return j.expMax >= 4;
    return true;
  }
  function visibleJobs() {
    var q = ui.search.trim().toLowerCase();
    var minSal = SALARY_STOPS_LPA[ui.salaryIdx] * 100000;
    var list = jobs().filter(function (j) {
      if (ui.place !== "All" && j.place !== ui.place) return false;
      if (ui.type !== "All" && j.type !== ui.type) return false;
      if (ui.cat !== "All" && j.cat !== ui.cat) return false;
      if (!expMatches(j, ui.exp)) return false;
      if (j.salMax < minSal) return false;
      if (ui.savedOnly && !isSaved(j.id)) return false;
      if (q && (j.title + " " + j.company + " " + j.skills.join(" ") + " " + j.place).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (ui.sort === "salaryDesc") return b.salMax - a.salMax;
      if (ui.sort === "salaryAsc") return a.salMax - b.salMax;
      if (ui.sort === "title") return a.title.localeCompare(b.title);
      return a.postedDays - b.postedDays || b.salMax - a.salMax;
    });
    return list;
  }
  function validateApply(v) {
    var errors = {};
    if (!v.name || v.name.trim().length < 3) errors.apName = "Enter your full name (at least 3 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email || "")) errors.apEmail = "Enter a valid email address.";
    if (!/^[6-9][0-9]{9}$/.test(v.mobile || "")) errors.apMobile = "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    if (!(v.expYears >= 0 && v.expYears <= 40) || v.expYearsRaw === "") errors.apExp = "Enter your experience in years (0 for fresher).";
    if (!v.city || v.city.trim().length < 2) errors.apCity = "Enter your current city.";
    if (v.expectedRaw !== "" && !(v.expected > 0)) errors.apExpected = "Expected salary must be above Rs.0, or leave it blank.";
    if (v.resume && !/^https?:\/\/[^\s]+\.[^\s]+$/.test(v.resume.trim())) errors.apResume = "Resume link must be a full URL starting with http:// or https://, or leave it blank.";
    if (!v.cover || v.cover.trim().length < 20) errors.apCover = "Cover note needs at least 20 characters. Say why you fit this role.";
    return errors;
  }
  function validatePost(v) {
    var errors = {};
    if (!v.title || v.title.trim().length < 5) errors.pjTitle = "Job title needs at least 5 characters.";
    if (!v.company || v.company.trim().length < 3) errors.pjCompany = "Enter the company name.";
    if (PLACES.indexOf(v.place) < 0) errors.pjPlace = "Select a city or work mode.";
    if (!(v.openings >= 1 && v.openings <= 100) || Math.floor(v.openings) !== v.openings) errors.pjOpenings = "Openings must be a whole number from 1 to 100.";
    if (!(v.expMin >= 0 && v.expMin <= 30)) errors.pjExpMin = "Minimum experience must be 0 to 30 years.";
    if (!(v.expMax >= 0 && v.expMax <= 30)) errors.pjExpMax = "Maximum experience must be 0 to 30 years.";
    else if (v.expMin >= 0 && v.expMax < v.expMin) errors.pjExpMax = "Maximum experience cannot be less than minimum.";
    if (!(v.salMin > 0)) errors.pjSalMin = "Minimum salary must be above Rs.0 per year.";
    else if (v.salMin < 50000) errors.pjSalMin = "Salary looks too low. Enter annual salary in INR, e.g. 600000 for Rs.6 LPA.";
    if (!(v.salMax > 0)) errors.pjSalMax = "Maximum salary must be above Rs.0 per year.";
    else if (v.salMin > 0 && v.salMax < v.salMin) errors.pjSalMax = "Maximum salary cannot be less than minimum salary.";
    var skills = (v.skillsRaw || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (skills.length < 2) errors.pjSkills = "Add at least 2 skills, comma separated.";
    if (!v.desc || v.desc.trim().length < 30) errors.pjDesc = "Description needs at least 30 characters.";
    return errors;
  }

  /* ---------- rendering ---------- */
  var AVATAR_COLORS = ["#1d4e89", "#1e7a46", "#b57f1e", "#7a3b2e", "#2e6b7a", "#4a5d23", "#8a2e4a", "#3d5a2e"];
  function avatarColor(company) {
    var h = 0;
    for (var i = 0; i < company.length; i++) h = (h * 31 + company.charCodeAt(i)) % 997;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  function initials(company) {
    return company.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("");
  }
  function renderJobs() {
    var list = visibleJobs();
    $("resultCount").textContent = "Showing " + list.length + " of " + jobs().length + " sample jobs.";
    $("jobsEmpty").hidden = list.length > 0;
    $("jobList").innerHTML = list.map(function (j) {
      var saved = isSaved(j.id), applied = !!activeApplication(j.id);
      return '<article class="job" data-id="' + esc(j.id) + '">' +
        '<div class="avatar" style="background:' + avatarColor(j.company) + '">' + esc(initials(j.company)) + "</div>" +
        '<div class="main-info"><h3>' + esc(j.title) + "</h3>" +
        '<span class="company">' + esc(j.company) + "</span> " +
        '<span class="type-tag">' + esc(j.type) + "</span>" +
        (applied ? ' <span class="applied-tag">Applied (demo)</span>' : "") +
        (j.own ? ' <span class="type-tag">Your posting</span>' : "") +
        '<div class="meta"><span>' + esc(j.place) + "</span><span>Experience: " + expLabel(j) + "</span>" +
        "<span>" + j.openings + (j.openings === 1 ? " opening" : " openings") + "</span><span>" + esc(j.cat) + "</span></div>" +
        '<span class="salary">' + formatSalary(j) + "</span>" +
        '<div class="skills">' + j.skills.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div></div>" +
        '<div class="side"><span class="posted">' + postedLabel(j) + "</span>" +
        '<button type="button" class="btn primary viewBtn">View and Apply</button>' +
        '<button type="button" class="btn ghost saveBtn' + (saved ? " active-toggle" : "") + '">' + (saved ? "Saved" : "Save Job") + "</button></div>" +
        "</article>";
    }).join("");
  }
  function statusClass(status) {
    return status.toLowerCase().replace(/[^a-z]+/g, " ").trim().split(" ")[0];
  }
  function renderApplications() {
    $("appsBadge").textContent = state.applications.length;
    $("appsEmpty").hidden = state.applications.length > 0;
    $("appList").innerHTML = state.applications.map(function (a) {
      var opts = STATUSES.map(function (s) {
        return '<option value="' + esc(s) + '"' + (a.status === s ? " selected" : "") + ">" + esc(s) + "</option>";
      }).join("");
      var closed = a.status === "Withdrawn";
      return '<div class="application" data-id="' + esc(a.id) + '">' +
        '<div class="app-head"><strong>' + esc(a.jobTitle) + " at " + esc(a.company) + "</strong>" +
        '<span class="status ' + statusClass(a.status) + '">' + esc(a.status) + "</span></div>" +
        '<div class="muted small">Applied ' + esc(a.appliedOn) + " (demo) | " + esc(a.name) + " | " + esc(a.mobile) + " | " + esc(a.email) +
        " | Experience: " + a.expYears + " years | City: " + esc(a.city) +
        (a.expected ? " | Expected: Rs." + lpa(a.expected) + " LPA" : "") + "</div>" +
        '<p class="small">' + esc(a.cover) + "</p>" +
        '<div class="app-controls">' +
        (closed ? "" : '<label>Simulate status <select class="statusSel">' + opts + "</select></label>" +
          '<button type="button" class="mini danger withdrawBtn">Withdraw</button>') +
        '<button type="button" class="mini danger delApp">Delete</button></div></div>';
    }).join("");
  }
  function renderMyJobs() {
    $("myJobsEmpty").hidden = state.own.length > 0;
    $("myJobs").innerHTML = state.own.map(function (j) {
      var count = state.applications.filter(function (a) { return a.jobId === j.id; }).length;
      return '<div class="my-row" data-id="' + esc(j.id) + '"><strong>' + esc(j.title) + "</strong>" +
        '<div class="muted small">' + esc(j.company) + " | " + esc(j.place) + " | " + formatSalary(j) +
        " | Demo applications received: " + count + "</div>" +
        '<div class="actions"><button type="button" class="mini editOwn">Edit</button>' +
        '<button type="button" class="mini danger delOwn">Delete</button></div></div>';
    }).join("");
  }
  function renderStats() {
    var all = jobs(), companies = {};
    all.forEach(function (j) { companies[j.company] = true; });
    $("statJobs").textContent = all.length;
    $("statCompanies").textContent = Object.keys(companies).length;
    $("statApps").textContent = state.applications.length;
    $("statSaved").textContent = state.saved.length;
    var stop = SALARY_STOPS_LPA[ui.salaryIdx];
    $("salaryLabel").textContent = stop === 0 ? "Any" : "Rs." + stop + " LPA and above";
  }
  function renderAll() { renderJobs(); renderApplications(); renderMyJobs(); renderStats(); }

  /* ---------- modal ---------- */
  function openModal(id) {
    var j = findJob(id);
    if (!j) return;
    ui.modalId = id;
    var applied = activeApplication(id);
    $("modalBody").innerHTML =
      '<h2 id="modalTitle">' + esc(j.title) + "</h2>" +
      '<p><span class="company">' + esc(j.company) + '</span> <span class="type-tag">' + esc(j.type) + "</span>" +
      (j.own ? ' <span class="type-tag">Your posting</span>' : " <span class=\"muted small\">Sample listing</span>") + "</p>" +
      '<p class="salary">' + formatSalary(j) + ' <span class="muted small">(approx ' + rs(j.salMin / 12) + " - " + rs(j.salMax / 12) + " per month)</span></p>" +
      '<div class="spec-grid">' +
      "<div><span>Location</span><strong>" + esc(j.place) + "</strong></div>" +
      "<div><span>Experience</span><strong>" + expLabel(j) + "</strong></div>" +
      "<div><span>Category</span><strong>" + esc(j.cat) + "</strong></div>" +
      "<div><span>Openings</span><strong>" + j.openings + "</strong></div>" +
      "<div><span>Posted</span><strong>" + postedLabel(j).replace("Posted ", "") + "</strong></div></div>" +
      "<h3>Skills</h3><div class=\"skills\">" + j.skills.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
      "<h3>About the role</h3><p>" + esc(j.desc) + "</p>" +
      '<div class="btn-row"><button type="button" class="btn ghost" id="modalSave">' + (isSaved(id) ? "Saved - tap to unsave" : "Save Job") + "</button></div>" +
      (applied
        ? '<p class="msg ok">You have already applied to this job (demo). Status: ' + esc(applied.status) + ". Manage it in My Applications.</p>"
        : '<h3>Apply (demo)</h3><p class="muted small">This application is saved in your browser only. No employer receives it.</p>' +
          '<form id="applyForm" novalidate>' +
          '<div class="form-row"><label>Full name<input id="apName" type="text" placeholder="e.g. Toufiq M"><span class="err" id="err-apName"></span></label>' +
          '<label>Email<input id="apEmail" type="email" placeholder="e.g. you@example.com"><span class="err" id="err-apEmail"></span></label></div>' +
          '<div class="form-row"><label>Mobile (10 digits)<input id="apMobile" type="tel" inputmode="numeric" maxlength="10" placeholder="e.g. 9876543210"><span class="err" id="err-apMobile"></span></label>' +
          '<label>Current city<input id="apCity" type="text" placeholder="e.g. Tadipatri"><span class="err" id="err-apCity"></span></label></div>' +
          '<div class="form-row"><label>Experience (years)<input id="apExp" type="number" min="0" max="40" step="0.5" placeholder="0 for fresher"><span class="err" id="err-apExp"></span></label>' +
          '<label>Expected salary (INR/year, optional)<input id="apExpected" type="number" min="0" step="1000" placeholder="e.g. 700000"><span class="err" id="err-apExpected"></span></label></div>' +
          '<label>Resume link (optional)<input id="apResume" type="url" placeholder="https://..."><span class="err" id="err-apResume"></span></label>' +
          '<label>Cover note<textarea id="apCover" rows="3" placeholder="Why you fit this role, your best project..."></textarea><span class="err" id="err-apCover"></span></label>' +
          '<p id="applyMsg" class="msg" role="status"></p>' +
          '<button type="submit" class="btn primary">Submit Demo Application</button></form>');
    $("modalBack").hidden = false;
    $("modalSave").addEventListener("click", function () { toggleSaved(id); openModal(id); });
    var form = $("applyForm");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = {
          name: $("apName").value, email: $("apEmail").value.trim(), mobile: $("apMobile").value.trim(),
          city: $("apCity").value, expYearsRaw: $("apExp").value.trim(), expYears: parseFloat($("apExp").value),
          expectedRaw: $("apExpected").value.trim(), expected: parseFloat($("apExpected").value),
          resume: $("apResume").value, cover: $("apCover").value
        };
        var errors = validateApply(v);
        ["apName", "apEmail", "apMobile", "apCity", "apExp", "apExpected", "apResume", "apCover"].forEach(function (f) {
          $("err-" + f).textContent = errors[f] || "";
        });
        var msg = $("applyMsg");
        if (Object.keys(errors).length) { msg.textContent = "Please fix the highlighted fields."; msg.className = "msg bad"; return; }
        if (activeApplication(id)) { msg.textContent = "You have already applied to this job."; msg.className = "msg bad"; return; }
        state.applications.unshift({
          id: "a" + Date.now().toString(36), jobId: j.id, jobTitle: j.title, company: j.company,
          name: v.name.trim(), email: v.email, mobile: v.mobile, city: v.city.trim(),
          expYears: v.expYears, expected: v.expectedRaw === "" ? null : Math.round(v.expected),
          resume: v.resume.trim(), cover: v.cover.trim(), status: "Applied",
          appliedOn: new Date().toLocaleString("en-IN")
        });
        save(); renderAll(); openModal(id);
      });
    }
  }
  function closeModal() { $("modalBack").hidden = true; ui.modalId = null; }
  $("modalClose").addEventListener("click", closeModal);
  $("modalBack").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  /* ---------- events ---------- */
  function switchTab(name) {
    document.querySelectorAll(".tab").forEach(function (t) { t.classList.toggle("active", t.dataset.tab === name); });
    document.querySelectorAll(".tabpane").forEach(function (p) { p.classList.toggle("active", p.id === "tab-" + name); });
  }
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () { switchTab(t.dataset.tab); });
  });
  $("fPlace").innerHTML = '<option value="All">All locations</option>' + PLACES.map(function (p) { return "<option>" + esc(p) + "</option>"; }).join("");
  $("pjPlace").innerHTML = '<option value="">Select city / mode</option>' + PLACES.map(function (p) { return "<option>" + esc(p) + "</option>"; }).join("");
  $("fCat").innerHTML = '<option value="All">All categories</option>' + CATEGORIES.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
  $("pjCat").innerHTML = CATEGORIES.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
  $("search").addEventListener("input", function () { ui.search = this.value; renderJobs(); });
  $("fPlace").addEventListener("change", function () { ui.place = this.value; renderJobs(); });
  $("fType").addEventListener("change", function () { ui.type = this.value; renderJobs(); });
  $("fCat").addEventListener("change", function () { ui.cat = this.value; renderJobs(); });
  $("fExp").addEventListener("change", function () { ui.exp = this.value; renderJobs(); });
  $("fSalary").addEventListener("input", function () { ui.salaryIdx = parseInt(this.value, 10); renderStats(); renderJobs(); });
  $("sortSel").addEventListener("change", function () { ui.sort = this.value; renderJobs(); });
  $("savedOnly").addEventListener("change", function () { ui.savedOnly = this.checked; renderJobs(); });
  $("btnResetFilters").addEventListener("click", function () {
    ui.search = ""; ui.place = "All"; ui.type = "All"; ui.cat = "All"; ui.exp = "any";
    ui.salaryIdx = 0; ui.sort = "newest"; ui.savedOnly = false;
    $("search").value = ""; $("fPlace").value = "All"; $("fType").value = "All"; $("fCat").value = "All";
    $("fExp").value = "any"; $("fSalary").value = "0"; $("sortSel").value = "newest"; $("savedOnly").checked = false;
    renderAll();
  });
  $("jobList").addEventListener("click", function (e) {
    var card = e.target.closest(".job");
    if (!card) return;
    if (e.target.closest(".viewBtn")) openModal(card.dataset.id);
    else if (e.target.closest(".saveBtn")) toggleSaved(card.dataset.id);
  });
  $("appList").addEventListener("change", function (e) {
    if (!e.target.classList.contains("statusSel")) return;
    var id = e.target.closest(".application").dataset.id;
    var app = state.applications.filter(function (a) { return a.id === id; })[0];
    if (app && STATUSES.indexOf(e.target.value) >= 0) { app.status = e.target.value; save(); renderAll(); }
  });
  $("appList").addEventListener("click", function (e) {
    var wrap = e.target.closest(".application");
    if (!wrap) return;
    var id = wrap.dataset.id;
    if (e.target.classList.contains("withdrawBtn")) {
      var app = state.applications.filter(function (a) { return a.id === id; })[0];
      if (app) { app.status = "Withdrawn"; save(); renderAll(); }
    } else if (e.target.classList.contains("delApp")) {
      state.applications = state.applications.filter(function (a) { return a.id !== id; });
      save(); renderAll();
    }
  });
  $("btnClearApps").addEventListener("click", function () { state.applications = []; save(); renderAll(); });
  function resetPostForm() {
    ui.editingId = null;
    $("postForm").reset();
    $("postTitle").textContent = "Post a Job (demo employer)";
    $("btnPostSubmit").textContent = "Publish Demo Job";
    $("btnPostCancel").hidden = true;
  }
  $("btnPostCancel").addEventListener("click", function () { resetPostForm(); $("postMsg").textContent = ""; });
  $("postForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {
      title: $("pjTitle").value, company: $("pjCompany").value, place: $("pjPlace").value,
      type: $("pjType").value, cat: $("pjCat").value,
      openings: parseFloat($("pjOpenings").value),
      expMin: parseFloat($("pjExpMin").value), expMax: parseFloat($("pjExpMax").value),
      salMin: parseFloat($("pjSalMin").value), salMax: parseFloat($("pjSalMax").value),
      skillsRaw: $("pjSkills").value, desc: $("pjDesc").value
    };
    var errors = validatePost(v);
    ["pjTitle", "pjCompany", "pjPlace", "pjOpenings", "pjExpMin", "pjExpMax", "pjSalMin", "pjSalMax", "pjSkills", "pjDesc"].forEach(function (f) {
      $("err-" + f).textContent = errors[f] || "";
    });
    var msg = $("postMsg");
    if (Object.keys(errors).length) { msg.textContent = "Please fix the highlighted fields."; msg.className = "msg bad"; return; }
    var data = {
      title: v.title.trim(), company: v.company.trim(), place: v.place, type: v.type, cat: v.cat,
      openings: v.openings, expMin: v.expMin, expMax: v.expMax,
      salMin: Math.round(v.salMin), salMax: Math.round(v.salMax),
      skills: v.skillsRaw.split(",").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 10),
      desc: v.desc.trim(), own: true, postedDays: 0
    };
    var doneText;
    if (ui.editingId) {
      var idx = state.own.findIndex(function (j) { return j.id === ui.editingId; });
      if (idx >= 0) { data.id = ui.editingId; data.postedDays = state.own[idx].postedDays; state.own[idx] = data; }
      doneText = "Job updated. See it in Find Jobs.";
    } else {
      data.id = "own" + Date.now().toString(36);
      state.own.unshift(data);
      doneText = "Demo job published in this browser. See it in Find Jobs.";
    }
    save(); resetPostForm(); renderAll();
    $("postMsg").textContent = doneText; $("postMsg").className = "msg ok";
  });
  $("myJobs").addEventListener("click", function (e) {
    var row = e.target.closest(".my-row");
    if (!row) return;
    var j = findJob(row.dataset.id);
    if (!j) return;
    if (e.target.classList.contains("delOwn")) {
      state.own = state.own.filter(function (x) { return x.id !== j.id; });
      state.saved = state.saved.filter(function (x) { return x !== j.id; });
      if (ui.editingId === j.id) resetPostForm();
      save(); renderAll();
    } else if (e.target.classList.contains("editOwn")) {
      ui.editingId = j.id;
      $("pjTitle").value = j.title; $("pjCompany").value = j.company; $("pjPlace").value = j.place;
      $("pjType").value = j.type; $("pjCat").value = j.cat; $("pjOpenings").value = j.openings;
      $("pjExpMin").value = j.expMin; $("pjExpMax").value = j.expMax;
      $("pjSalMin").value = j.salMin; $("pjSalMax").value = j.salMax;
      $("pjSkills").value = j.skills.join(", "); $("pjDesc").value = j.desc;
      $("postTitle").textContent = "Edit Your Job Posting";
      $("btnPostSubmit").textContent = "Save Changes";
      $("btnPostCancel").hidden = false;
      switchTab("post");
    }
  });

  load();
  renderAll();
  window.__app = {
    state: state, ui: ui, jobs: jobs, visibleJobs: visibleJobs,
    formatSalary: formatSalary, validateApply: validateApply, validatePost: validatePost,
    toggleSaved: toggleSaved, activeApplication: activeApplication, expMatches: expMatches,
    openModal: openModal, switchTab: switchTab, SALARY_STOPS_LPA: SALARY_STOPS_LPA
  };
})();
