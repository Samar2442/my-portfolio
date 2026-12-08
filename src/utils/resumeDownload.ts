import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  HACKATHON_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

/**
 * Generates and downloads a clean, self-contained A4-ready HTML resume
 * containing the profile details maintained in portfolioData.
 */
export function downloadResumeDocument(): void {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #111416;
      background: #ffffff;
      max-width: 820px;
      margin: 0 auto;
      padding: 24px;
      line-height: 1.45;
      font-size: 13px;
    }
    h1 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
    .subtitle { color: #3b4248; font-weight: 600; margin-top: 4px; }
    .contact { margin-top: 8px; font-size: 12px; color: #4a5258; }
    .contact a { color: #111416; text-decoration: none; border-bottom: 1px solid #cbd5e1; }
    h2 {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      border-bottom: 1.5px solid #111416;
      padding-bottom: 4px;
      margin: 18px 0 8px;
    }
    .item { margin-bottom: 10px; }
    .item-header { display: flex; justify-content: space-between; font-weight: 700; }
    .muted { color: #4a5258; font-weight: 500; }
    ul { margin: 4px 0 0 18px; padding: 0; }
    li { margin-bottom: 2px; }
    .skills-grid { display: grid; grid-template-columns: 150px 1fr; gap: 4px 12px; }
    .skill-cat { font-weight: 700; font-size: 12px; }
  </style>
</head>
<body>
  <header>
    <h1>${PROFILE.name}</h1>
    <div class="subtitle">${PROFILE.role}</div>
    <div class="contact">
      ${PROFILE.location} &bull;
      <a href="mailto:${PROFILE.email}">${PROFILE.email}</a> &bull;
      <a href="${PROFILE.github}">${PROFILE.github}</a> &bull;
      <a href="${PROFILE.linkedin}">LinkedIn</a>
    </div>
  </header>

  <section>
    <h2>Profile</h2>
    <p style="margin:0;">${PROFILE.aboutParagraphs.join(' ')}</p>
  </section>

  <section>
    <h2>Education</h2>
    <div class="item">
      <div class="item-header">
        <span>${EDUCATION.institution}</span>
        <span class="muted">Expected ${EDUCATION.expectedGraduation}</span>
      </div>
      <div>${EDUCATION.degree} &mdash; ${EDUCATION.sgpaNote}: <strong>${EDUCATION.sgpa}</strong></div>
    </div>
  </section>

  <section>
    <h2>Experience</h2>
    ${EXPERIENCE_ITEMS.map(
      (exp) => `
      <div class="item">
        <div class="item-header">
          <span>${exp.company} &mdash; ${exp.role}</span>
          <span class="muted">${exp.period} · ${exp.mode}</span>
        </div>
        <div class="muted">${exp.reference}</div>
        <ul>
          ${exp.completedWork.map((w) => `<li><strong>Completed:</strong> ${w}</li>`).join('')}
          ${exp.ongoingAssignments.map((w) => `<li><strong>Ongoing:</strong> ${w}</li>`).join('')}
        </ul>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Featured Projects</h2>
    ${PROJECTS.map(
      (p) => `
      <div class="item">
        <div class="item-header">
          <span>${p.title} &mdash; <span class="muted">${p.subtitle}</span></span>
          <span class="muted">${p.stack.slice(0, 5).join(', ')}</span>
        </div>
        <div>${p.summary}</div>
        <div class="muted">${p.status}</div>
        ${p.repositoryLinks.map((repository) => `<a href="${repository.url}">${repository.label}</a>`).join(' &bull; ')}
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Technical Skills</h2>
    <div class="skills-grid">
      ${SKILL_CATEGORIES.map(
        (cat) => `
        <div class="skill-cat">${cat.title}</div>
        <div>${cat.skills.join(', ')}</div>`
      ).join('')}
    </div>
  </section>

  <section>
    <h2>Certifications &amp; Hackathons</h2>
    <ul>
      ${CERTIFICATIONS.map((c) => `<li><strong>${c.title}</strong> &mdash; ${c.issuer}</li>`).join('')}
      ${HACKATHON_HIGHLIGHTS.events.map((event) => `<li><strong>${event.name}</strong> &mdash; ${event.project}: ${event.outcome}</li>`).join('')}
    </ul>
  </section>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Samaresh_Debnath_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
