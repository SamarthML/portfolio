# Samarth ML — AI Engineer Portfolio

A single-page portfolio built with **Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion and Lucide**, exported as a static site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Deploy to Vercel (free)

1. Push this folder to a new GitHub repo (e.g. `SamarthML/portfolio`).
2. On vercel.com → **Add New → Project** → import the repo → **Deploy**. No settings to change.
3. Update `siteUrl` in `src/data/portfolio.ts` to your final URL (needed for Open Graph link previews) and push again.

## Editing content

**All text lives in `src/data/portfolio.ts`.** Every number in it was checked against the project READMEs on GitHub and the resume in `public/`. Change content there — components don't need edits.

| What | Where |
|---|---|
| Projects, metrics, links, status | `projects` in `src/data/portfolio.ts` |
| Tech Mahindra experience | `experience` |
| Skills, certifications | `skills`, `certifications` |
| Resume PDF | replace `public/Samarth_ML_AI_Engineer_Resume.pdf` (keep the name or update `profile.resume`) |
| Link preview image | `public/og.png` (1200×630) |

## Before going live — TODO

- [ ] When the Agentic E-commerce Support project has a public repo, add `github` and change `status` from `"Planned"`.
- [ ] Update `siteUrl` after deploying.

## Structure

```
src/
  app/            layout (SEO, Open Graph, fonts), page, global styles
  components/     nav, hero, projects (case studies), sections (experience,
                  engineering diagrams, skills, certifications, about, contact)
  data/           portfolio.ts — all content
public/           resume PDF, og.png, icon.svg
```
