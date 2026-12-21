# Lea Sony Jacob — Engineering Portfolio

Production-quality personal portfolio for **Cloud, DevOps, SRE, Platform, DevSecOps and MLOps** opportunities in **Dubai and the wider UAE**.

Built with **React, TypeScript, Vite and Tailwind CSS**. Content is data-driven (`src/data/*`) so you can update profile, experience and projects without rewriting UI.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build    # typecheck + production bundle → dist/
npm run preview  # serve dist locally
npm run lint     # oxlint
```

## What’s included

### Website

| Route | Purpose |
|---|---|
| `/` | Hero, About, Skills, Experience, Projects, Architecture, Certifications, Contact |
| `/projects/:slug` | Full project case studies |
| `/career` | Capability roadmap + interview Q&A |
| `/resume` | ATS-friendly printable resume |

### Career deliverables (docs/)

- `docs/ATS_RESUME.md` — ATS resume draft
- `docs/PROJECT_ROADMAP.md` — what to learn next
- `docs/INTERVIEW_PREP.md` — project-grounded Q&A
- `docs/GITHUB_PROFILE_README.md` — GitHub profile README draft
- `docs/DEPLOYMENT.md` — free hosting (GitHub Pages, Cloudflare, Netlify, Vercel)
- `docs/MISSING_INFORMATION.md` — checklist of placeholders to fill

### Resume PDF

Download button → `public/resume/Lea-Sony-Jacob-Resume.pdf`  
How to replace: `public/resume/README.md`

## Architecture (beginner-friendly)

- **Vite** bundles a fast React SPA.
- **Tailwind CSS v4** provides the design tokens (navy/charcoal + cyan accents) in `src/index.css`.
- **React Router** handles pages; home sections use hash links (`/#projects`).
- **`src/data/`** is the single source of truth for profile, skills, experience, projects, certs, roadmap and interview answers.
- **Architecture diagrams** are React components (not paid diagram SaaS) so they stay free and versioned.

## Customize

1. Edit `src/data/profile.ts` (email, LinkedIn, GitHub, education).
2. Edit `src/data/experience.ts` (real employers and dates only).
3. Point `repoUrl` values in `src/data/projects.ts` at your GitHub repos.
4. Replace the resume PDF under `public/resume/`.
5. Update canonical URL in `index.html` after you deploy.

## Design intent

Dark navy/charcoal foundation, restrained cyan accents, Sora + IBM Plex Mono typography, technical/editorial layout. Honest seniority: early-career / aspiring — labs clearly labeled, AZ-104 never claimed early.

## Deploy

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**. Prefer free static hosts; no paid APIs required.

## License

Personal portfolio content — adapt for your own use. Replace personal details before publishing if forking.
