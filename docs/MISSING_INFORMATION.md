# Missing Information & Assets Checklist

Supply these before publishing or applying. Bracketed placeholders exist throughout the site and docs.

## Identity & contact

- [ ] Professional email address
- [ ] Phone number (with country code; UAE applications often expect this)
- [ ] LinkedIn profile URL
- [ ] GitHub username / profile URL
- [ ] Preferred location wording (e.g. “Based in X, relocating to Dubai”)
- [ ] Portfolio production URL (after deploy) for canonical/OG tags

## Experience (do not invent)

- [ ] DevOps / Reliability employer or team official name
- [ ] Exact employment dates (Month Year – Month Year)
- [ ] City / country for that role
- [ ] 2–4 verified achievement bullets (tools used; no fake metrics)
- [ ] Internship company official name
- [ ] Internship dates and location
- [ ] Any approved wording from offer letters / experience letters

## Education

- [ ] University / college official name
- [ ] Start and graduation years
- [ ] City / country
- [ ] Optional: CGPA only if strong and you want it listed

## Certifications

- [ ] AZ-900 earned month/year
- [ ] Optional Microsoft credential ID / Credly link
- [ ] AZ-104: keep **In progress** until you pass — then flip status in `src/data/certifications.ts`

## Projects & media

- [ ] Real GitHub repository URLs for all four projects
- [ ] Screenshots: MLflow UI, CI runs, Grafana dashboards, GHCR package page
- [ ] Place images under `public/projects/<slug>/` and wire them on project pages when ready
- [ ] Short Loom/video walkthroughs (optional, free)

## Resume

- [ ] Final ATS PDF replacing `public/resume/Lea-Sony-Jacob-Resume.pdf`
- [ ] Consistent dates/names across LinkedIn, resume and this site

## Files to edit after you have real data

| Data | File |
|---|---|
| Name, contact, education, summary | `src/data/profile.ts` |
| Jobs / internship | `src/data/experience.ts` |
| Skills tweaks | `src/data/skills.ts` |
| Project repos & status | `src/data/projects.ts` |
| Cert dates/IDs | `src/data/certifications.ts` |
| SEO canonical URL | `index.html` |
| Resume PDF | `public/resume/Lea-Sony-Jacob-Resume.pdf` |
