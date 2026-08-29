# Portfolio Website Overview & Navigation

This document outlines the architecture, page structure, and navigation of Zunaid Mullick's developer portfolio website [https://zunaidmullick.vercel.app/](https://zunaidmullick.vercel.app/).

---

## Main Navigation Menu

The main navigation menu is accessible globally across all public pages:

1. **Projects**: [`/projects`](https://zunaidmullick.vercel.app/projects) — Filterable showcase of full-stack, backend, and AI projects.
2. **Experience**: [`/experience`](https://zunaidmullick.vercel.app/experience) — Education timeline and certifications.
3. **Skills**: [`/skills`](https://zunaidmullick.vercel.app/skills) — Comprehensive tech stack, proficiency ratings, and categorized tools.
4. **Blogs**: [`/blogs`](https://zunaidmullick.vercel.app/blogs) — Technical articles and engineering writeups powered by Supabase CMS.
5. **Contact**: [`/contact`](https://zunaidmullick.vercel.app/contact) — Contact form powered by direct SMTP delivery.

---

## Detailed Page Structure

### 1. Home (`/`)
- **Hero Section**: Introduction, role title (Software Engineer & Backend Developer), key value proposition, social links, and call-to-action buttons.
- **Featured Projects**: Highlighting top 3 full-stack projects with live/code links and technology tags.
- **Featured Skills**: Core proficiencies (Python, Node.js, Express.js, React, MongoDB, Flask).
- **Contact CTA**: Direct link and quick access to get in touch.

### 2. Projects (`/projects`) & Detail (`/projects/[projectId]`)
- Interactive category filter (Full Stack, Frontend, Backend, Web Dev, etc.).
- 10 in-depth projects featuring live previews, tech badges, architectural highlights, and GitHub repository links.

### 3. Skills (`/skills`)
- 17 categorized technologies across languages, frameworks, databases, and developer tools with 1-5 rating metrics.

### 4. Experience & Journey (`/experience`)
- Academic background (B.Tech in CSE at MAKAUT, ISC High School).
- Professional certifications (Google AI Essentials, Prompt Engineering, IBM Data Science).

### 5. Blogs (`/blogs`) & Single Post (`/blogs/[slug]`)
- Supabase-backed dynamic CMS rendering markdown with GFM tables and Prism.js syntax highlighting.

### 6. Contact (`/contact`)
- React Hook Form + Zod validated form with direct SMTP email delivery via Gmail Nodemailer API.

### 7. Admin CMS (`/admin`, `/admin/login`, `/admin/create`, `/admin/edit/[id]`)
- Protected administration panel powered by Supabase Auth and Next.js proxy middleware for creating and managing blog articles.

---

## Features & UX Highlights

- **Theme Engine**: System-aware Dark/Light mode toggle with persistent state via `next-themes`.
- **Fluid Micro-Animations**: Smooth page and element transitions powered by Framer Motion.
- **Responsive Layout**: Designed for mobile, tablet, and desktop viewing.
- **SEO & Performance**: 100/100 Lighthouse performance metrics, dynamic sitemap, OpenGraph previews, and PWA manifest.
