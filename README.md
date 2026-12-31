# Dhanush M. — Developer Portfolio

A modern, responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, Lucide React Icons, and React Router DOM.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalizing Your Portfolio

All personal details, links, skills, experience, internships, education, and projects live in centralized files:

- **`src/data/profile.js`** — Name, title, tagline, email, GitHub/LinkedIn URLs, resume path, About Me paragraphs, factual highlights, navigation links, and services.
- **`src/data/skills.js`** — Categorized technical skills and `Learning` tags.
- **`src/data/experience.js`** — Professional experience, internships, and education.
- **`src/data/projects.js`** — Featured projects, descriptions, tech badges, highlights, GitHub URLs, and live demo URLs.

## Adding Your Resume PDF

1. Place your resume PDF at:
   ```text
   public/Dhanush_M_Resume.pdf
   ```
2. Every **Download Resume** button checks for `/Dhanush_M_Resume.pdf` and downloads it automatically. Until the file is added, visitors see a helpful dialog offering to request it by email.
3. To use a different filename, update `resume.url` and `resume.fileName` in `src/data/profile.js`.

## Updating Placeholder Links

Before publishing, replace placeholder URLs in:

- `src/data/profile.js` (`social.github.url` and `social.linkedin.url`)
- `src/data/projects.js` (`githubUrl` and `demoUrl` for each project)

## Contact Form

No backend is required. Submitting the validated contact form launches the visitor's default email client with a pre-filled draft to `dhanushmanikandan10@gmail.com`.

## Deploying to Vercel

This repository includes `vercel.json` for client-side routing (`BrowserRouter`).

1. Push the project to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the defaults (**Framework:** Vite, **Build Command:** `npm run build`, **Output Directory:** `dist`).
4. Click **Deploy**.

## Deploying to Netlify

This repository includes `netlify.toml` for SPA redirects.

1. Push the project to GitHub.
2. Open [app.netlify.com](https://app.netlify.com) and select **Add new site → Import an existing project**.
3. Use **Build command:** `npm run build` and **Publish directory:** `dist`.
4. Click **Deploy site**.
