# Rohan Yadav — Portfolio

A modern, responsive personal portfolio built with React, Vite, and Tailwind CSS, based on Rohan Yadav's resume and prior portfolio design.

## Stack

- React 18 + Vite
- Tailwind CSS
- lucide-react (icons)
- Fraunces (display serif), Manrope (sans body), JetBrains Mono (mono accents) via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`, ready to deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Project structure

```
src/
  assets/           profile photo
  components/       Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
  data/content.js   all resume content in one place — edit this file to update text
  App.jsx
  main.jsx
  index.css
public/
  files/            downloadable résumé PDF (linked from the hero "Download résumé" button)
```

## Editing content

Everything text-based — name, bio, skills, experience, projects, education, contact details — lives in
`src/data/content.js`. Update that file and every section that uses it updates automatically.

To swap the profile photo, replace `src/assets/rohan.jpg` (or update the import in
`src/components/Hero.jsx` if you rename the file).

To swap the downloadable résumé, replace `public/files/Rohan_Yadav_Resume.pdf` with the same filename,
or update `resumeFile` in `src/data/content.js`.

## Notes

- The contact form has no backend — submitting it opens the visitor's email client with a pre-filled
  message addressed to the email in `content.js`. Wire it up to a form service (Formspree, Resend, etc.)
  if you'd like it to send without leaving the page.
- Sections are anchor-linked (`#about`, `#projects`, etc.) with active-state scroll-spy in the navbar.
