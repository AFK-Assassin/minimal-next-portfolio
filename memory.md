# 🧠 Project Memory — Zunaid Mullick's Portfolio

> **Last updated:** 2026-08-29
> **Repository:** `minimal-next-portfolio`
> **Live URL:** https://zunaidmullick.vercel.app
> **Owner:** Zunaid Mullick (`AFK-Assassin`)

---

## 1. Overview

A personal developer portfolio and blog CMS built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS 3**. Deployed on **Vercel**. Features dark/light theme, Framer Motion animations, Supabase-backed blog CMS with admin panel, and a Nodemailer contact form.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI Library | React 19, React DOM 19 |
| Styling | Tailwind CSS 3.4 + `tailwindcss-animate` |
| Animations | Framer Motion 12 |
| UI Components | Radix UI (Accordion, Dialog, Dropdown, Label, Slot, Tabs, Toast, Tooltip) |
| Icons | Lucide React, React Icons |
| State Management | Zustand 5 |
| Forms | React Hook Form 7 + Zod validation + `@hookform/resolvers` |
| Blog CMS Backend | Supabase (auth + database) via `@supabase/supabase-js` & `@supabase/ssr` |
| Blog Rendering | Remark + remark-html + remark-gfm + remark-prism + gray-matter |
| Email (Contact) | Nodemailer (SMTP) — primary; SendGrid (`@sendgrid/mail`) — fallback |
| Sanitization | isomorphic-dompurify |
| Analytics | Vercel Analytics (`@vercel/analytics`) + Google Analytics (`@next/third-parties`) |
| Fonts | Inter (Google Fonts, `--font-sans`), CalSans-SemiBold (local, `--font-heading`) |
| Deployment | Vercel |
| Code Quality | ESLint 9, Prettier 3, `prettier-plugin-organize-imports` |

---

## 3. Project Structure

```
minimal-next-portfolio/
├── app/
│   ├── (root)/                    # Route group — public pages
│   │   ├── layout.tsx             # Public layout (navbar + footer)
│   │   ├── page.tsx               # Home page (hero, featured projects, skills, contact)
│   │   ├── blogs/                 # Blog listing & individual blog pages
│   │   ├── contact/               # Contact form page
│   │   ├── experience/            # Education & journey timeline
│   │   ├── projects/              # Project listing & individual project pages
│   │   ├── resume/                # Resume/CV page
│   │   └── skills/                # Skills showcase page
│   ├── admin/                     # Admin panel (auth-protected)
│   │   ├── layout.tsx             # Admin layout
│   │   ├── page.tsx               # Admin dashboard (blog management)
│   │   ├── create/                # Create new blog post
│   │   ├── edit/                  # Edit existing blog post
│   │   └── login/                 # Admin login page
│   ├── api/
│   │   └── contact/               # Contact form API route (Nodemailer SMTP)
│   ├── globals.css                # Global styles + CSS custom properties (HSL design tokens)
│   ├── layout.tsx                 # Root layout (fonts, metadata, providers, analytics)
│   ├── manifest.ts                # PWA web manifest
│   ├── sitemap.ts                 # Dynamic sitemap generation
│   └── favicon.ico
├── assets/
│   └── fonts/
│       └── CalSans-SemiBold.woff2 # Local heading font
├── components/
│   ├── admin/                     # Admin panel components
│   ├── blogs/                     # Blog UI components
│   ├── common/                    # Shared components (icons, analytics, theme-provider, navbar, footer)
│   ├── contact/                   # Contact form components
│   ├── experience/                # Timeline/experience components
│   ├── forms/                     # Form components
│   ├── modals/                    # Modal dialogs
│   ├── projects/                  # Project cards, filters, detail views
│   ├── skills/                    # Skills grid/cards
│   └── ui/                        # Radix-based shadcn/ui primitives (button, dialog, toast, tabs, etc.)
├── config/                        # All static data & configuration
│   ├── constants.ts               # Type definitions (ValidSkills, ValidCategory, ValidExpType, ValidPages)
│   ├── experience.ts              # Education & certifications data
│   ├── pages.ts                   # Page titles, descriptions, metadata per page
│   ├── projects.ts                # All 10 project entries (ProjectInterface[])
│   ├── routes.ts                  # Navigation menu items
│   ├── site.ts                    # Site metadata (name, URL, socials, OG image, keywords)
│   ├── skills.ts                  # Skills list with ratings & icons
│   └── socials.ts                 # Social links (GitHub, LinkedIn, Gmail)
├── content/
│   └── blogs/                     # Markdown blog post files (if any local)
├── hooks/
│   ├── use-lock-body.ts           # Body scroll lock hook
│   └── use-modal-store.ts         # Zustand modal state store
├── information/
│   ├── overview.md                # Project overview documentation
│   └── structure.md               # Project structure documentation
├── lib/
│   ├── blogs.ts                   # Blog data fetching & markdown processing utilities
│   ├── supabase.ts                # Supabase client initialization
│   └── utils.ts                   # Utility functions (cn helper for Tailwind class merging)
├── middleware.ts                   # Supabase auth middleware — protects /admin routes
├── providers/
│   ├── animation-provider.tsx     # Framer Motion AnimatePresence provider
│   └── modal-provider.tsx         # Modal context provider
├── public/                        # Static assets
│   ├── profile-img.png            # Profile photo
│   ├── logo.png                   # Site logo
│   ├── Muscle-fit-academy.png     # Project screenshot
│   ├── rentooz.png                # Project screenshot
│   ├── resume-builder.png         # Project screenshot
│   ├── github-placeholder.svg     # Fallback project image
│   ├── Cv_updated.pdf             # Resume PDF
│   ├── robots.txt                 # SEO robots file
│   ├── blogs/                     # Blog-related static assets
│   ├── experience/                # Experience-related static assets
│   └── projects/                  # Project-related static assets
├── .env.local                     # Environment variables (secrets — NOT committed)
├── .env.example                   # Env template for new setups
├── components.json                # shadcn/ui component config
├── middleware.ts                   # Supabase auth guard
├── next.config.js                 # Next.js config (CORS headers for contact API)
├── tailwind.config.js             # Tailwind config (HSL design tokens, custom fonts, animations)
├── tsconfig.json                  # TypeScript config
├── postcss.config.js              # PostCSS config
├── .prettierrc                    # Prettier config
└── eslint.config.mjs              # ESLint flat config
```

---

## 4. Environment Variables

Reference: `.env.example`

| Variable | Purpose | Required |
|---|---|---|
| `SMTP_HOST` | Email SMTP host (e.g. `smtp.gmail.com`) | ✅ for contact form |
| `SMTP_PORT` | SMTP port (default: `587`) | ✅ for contact form |
| `SMTP_SECURE` | TLS flag (default: `false`) | ✅ for contact form |
| `SMTP_USER` | SMTP email address | ✅ for contact form |
| `SMTP_PASS` | SMTP app password | ✅ for contact form |
| `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID` | Google Analytics Measurement ID | Optional |
| `NEXT_PUBLIC_RESUME_LINK` | Public URL for resume download | Optional |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | ✅ for blog CMS |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key | ✅ for blog CMS |
| `GOOGLE_FORM_LINK` | Google Forms fallback URL | Optional |
| `GOOGLE_FORM_FIELD_ID_NAME` | Google Form name field ID | Optional |
| `GOOGLE_FORM_FIELD_ID_EMAIL` | Google Form email field ID | Optional |
| `GOOGLE_FORM_FIELD_ID_MESSAGE` | Google Form message field ID | Optional |
| `GOOGLE_FORM_FIELD_ID_SOCIAL` | Google Form social field ID | Optional |

---

## 5. Routing & Pages

### Public Routes (Route Group: `(root)`)

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero section, featured projects, featured skills, contact CTA |
| `/projects` | Projects | Filterable project gallery (by category) |
| `/projects/[id]` | Project Detail | Individual project page with screenshots, tech stack, description |
| `/experience` | Education & Journey | Timeline of education, certifications |
| `/skills` | Skills | Full skills grid with ratings |
| `/blogs` | Blogs | Blog listing (pulled from Supabase) |
| `/blogs/[slug]` | Blog Post | Individual blog post (markdown rendered) |
| `/contact` | Contact | Contact form (Nodemailer SMTP) |
| `/resume` | Resume | Resume display/download page |

### Admin Routes (Auth-Protected via Middleware)

| Route | Page | Description |
|---|---|---|
| `/admin/login` | Login | Supabase email/password authentication |
| `/admin` | Dashboard | Blog post management (CRUD) |
| `/admin/create` | Create Post | New blog post editor |
| `/admin/edit/[id]` | Edit Post | Edit existing blog post |

### API Routes

| Route | Method | Description |
|---|---|---|
| `/api/contact` | POST | Sends contact form email via Nodemailer SMTP |

---

## 6. Navigation Config

Main navbar items (defined in `config/routes.ts`):

1. **Projects** → `/projects`
2. **Experience** → `/experience`
3. **Skills** → `/skills`
4. **Blogs** → `/blogs`
5. **Contact** → `/contact`

---

## 7. Data Models & Interfaces

### `ProjectInterface` (config/projects.ts)

```typescript
{
  id: string;                           // URL slug
  type: ValidExpType;                   // "Personal" | "Professional"
  companyName: string;                  // Project display name
  category: ValidCategory[];           // ["Full Stack", "Frontend", "Backend", "UI/UX", "Web Dev", "Mobile Dev", "3D Modeling"]
  shortDescription: string;            // Card preview text
  websiteLink?: string;                // Live demo URL
  githubLink?: string;                 // GitHub repo URL
  techStack: ValidSkills[];            // Array of tech used
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;                 // Logo/screenshot path in /public
  descriptionDetails: {
    paragraphs: string[];              // Detail page paragraphs
    bullets: string[];                 // Detail page bullet points
  };
  pagesInfoArr: {
    title: string;
    imgArr: string[];                  // Screenshot paths
    description?: string;
  }[];
}
```

### `ExperienceInterface` (config/experience.ts)

```typescript
{
  id: string;
  position: string;                    // Role/degree title
  company: string;                     // Organization name
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}
```

### `skillsInterface` (config/skills.ts)

```typescript
{
  name: string;
  description: string;
  rating: number;                      // 1-5 rating
  icon: any;                           // Icon component from components/common/icons
}
```

### `SocialInterface` (config/socials.ts)

```typescript
{
  name: string;
  username: string;
  icon: any;
  link: string;
}
```

---

## 8. Projects List (10 total)

| # | ID | Name | Category | Tech Stack |
|---|---|---|---|---|
| 1 | `muscle-fit-academy` | Muscle Fit Academy | Full Stack, Web Dev | React, Vite, Node.js, Express.js, MongoDB, JWT |
| 2 | `ai-code-reviewer` | AI Code Reviewer | Full Stack, Web Dev | React, Node.js, Express.js, Gemini API, Prism.js |
| 3 | `resume-builder` | Interactive ATS Resume Builder | Frontend, Web Dev, UI/UX | React, JavaScript, HTML5, CSS3, Tailwind CSS |
| 4 | `rentooz-rental-marketplace` | Rentooz – Rental Marketplace | Full Stack, Web Dev | React, Flask, TypeScript, Python, SQLite, JWT |
| 5 | `jarvis-voice-assistant` | Jarvis AI Voice Assistant | Backend, Web Dev | Python, Gemini API, LLM Applications |
| 6 | `social-feed-api` | Social Feed REST API | Backend | Node.js, Express.js, MongoDB, JWT |
| 7 | `flask-blog-cms` | Flask Dynamic Blog & CMS | Full Stack, Backend, Web Dev | Python, Flask, SQL, SQLite, Bootstrap |
| 8 | `company-directories` | Enterprise Directory Portal | Full Stack, Web Dev | JavaScript, Node.js, Express.js, HTML5, CSS3 |
| 9 | `flask-qr-generator` | Flask QR Code Generator | Backend, Web Dev | Python, Flask, HTML5, CSS3 |
| 10 | `python-mini-projects` | Python & Flask Utilities Suite | Backend, Web Dev | Python, Flask, Bootstrap, HTML5, CSS3 |

**Featured projects** (shown on home page): first 3 — Muscle Fit Academy, AI Code Reviewer, Resume Builder.

---

## 9. Skills List (17 total, sorted by rating)

| Skill | Rating |
|---|---|
| Python | 5 |
| JavaScript | 5 |
| React | 5 |
| Node.js | 5 |
| Express.js | 5 |
| Flask | 5 |
| MongoDB | 5 |
| Tailwind CSS | 5 |
| Vite | 5 |
| HTML 5 | 5 |
| CSS 3 | 5 |
| Git & GitHub | 5 |
| Postman | 5 |
| VS Code | 5 |
| SQLite | 4 |
| Bootstrap | 4 |
| Netlify | 4 |

**Featured skills** (home page): top 6 by rating.

---

## 10. Education & Certifications

| ID | Title | Organization | Period | Key Detail |
|---|---|---|---|---|
| `makaut-btech` | B.Tech in CSE | MAKAUT, Kolkata | Sep 2021 – Jun 2025 | CGPA 7.38/10 |
| `st-thomas-high-school` | Higher Secondary (ISC) | St. Thomas High School, Kolkata | Jun 2019 – May 2021 | 76.5% |
| `certifications` | Professional Certifications | Google & IBM | 2024 – Present | Google AI Essentials, Prompt Engineering, IBM Data Science |

---

## 11. Social Links

| Platform | Username | URL |
|---|---|---|
| GitHub | @AFK-Assassin | https://github.com/AFK-Assassin |
| LinkedIn | Zunaid Mullick | https://www.linkedin.com/in/zunaid-mullick-a9b9a6305 |
| Gmail | zunaidmullick.engineer | zunaidmullick.engineer@gmail.com |

---

## 12. Site Metadata (`config/site.ts`)

| Field | Value |
|---|---|
| `name` | Zunaid Mullick - Software Engineer |
| `authorName` | Zunaid Mullick |
| `username` | AFK-Assassin |
| `email` | zunaidmullick.engineer@gmail.com |
| `url` | https://zunaidmullick.vercel.app |
| `description` | Zunaid Mullick - Software Engineer & Backend Developer skilled in Python, Flask, Node.js, Express.js, React, MongoDB, and SQLite. |

---

## 13. Design System

### Theming
- **Dark mode** via `next-themes` with class strategy (`darkMode: ["class"]`)
- Themes: `light`, `dark` (system default)
- All colors use **HSL CSS custom properties** defined in `globals.css`

### Tailwind Design Tokens
- HSL-based semantic color tokens: `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `card`, `popover`
- Each token has a `-foreground` variant
- Border radius: `--radius` CSS variable with `lg`, `md`, `sm` variants
- Container: centered, `2rem` padding, max `1400px` at `2xl`

### Fonts
- **Body:** Inter (Google Fonts) → `--font-sans`
- **Headings:** CalSans-SemiBold (local woff2) → `--font-heading`

### Component Library
- **shadcn/ui** primitives built on Radix UI (configured via `components.json`)
- Accordion, Button, Dialog, Dropdown Menu, Label, Tabs, Toast, Tooltip

---

## 14. Key Architectural Patterns

### Authentication
- **Supabase Auth** for admin panel login (email/password)
- **Middleware** (`middleware.ts`) intercepts all requests, creates Supabase server client, checks auth for `/admin/*` routes
- Unauthenticated users redirected to `/admin/login`
- Already-authenticated users redirected from `/admin/login` to `/admin`

### Blog CMS
- Blog posts stored in **Supabase database**
- Admin can create/edit/delete posts via `/admin` dashboard
- Blog rendering uses **remark pipeline**: markdown → remark-gfm → remark-prism (syntax highlighting) → remark-html
- Content sanitized with **isomorphic-dompurify**
- Frontmatter parsed with **gray-matter**

### Contact Form
- **Primary:** Nodemailer via Gmail SMTP (API route: `/api/contact`)
- **Fallback:** Google Forms submission (optional, configured via env vars)
- CORS headers configured in `next.config.js` for the contact API

### State Management
- **Zustand** for modal store (`hooks/use-modal-store.ts`)
- React Hook Form + Zod for form state/validation

### SEO
- Dynamic metadata per page via Next.js `metadata` export
- OpenGraph + Twitter card meta tags
- Dynamic sitemap generation (`app/sitemap.ts`)
- PWA manifest (`app/manifest.ts`)
- `robots.txt` in `/public`
- Canonical URLs configured
- Google Bot directives set

---

## 15. Scripts

```bash
npm run dev      # Start development server (next dev)
npm run build    # Production build (next build)
npm run start    # Start production server (next start)
npm run lint     # Run ESLint
```

---

## 16. Key Dependencies Summary

| Package | Version | Purpose |
|---|---|---|
| `next` | ^16.0.10 | App framework |
| `react` / `react-dom` | 19.2.0 | UI library |
| `tailwindcss` | ^3.4.17 | Utility CSS |
| `framer-motion` | ^12.5.0 | Animations |
| `zustand` | ^5.0.2 | State management |
| `@supabase/supabase-js` | ^2.112.4 | Supabase client |
| `@supabase/ssr` | ^0.12.5 | Supabase SSR helpers |
| `nodemailer` | ^6.9.16 | Email sending |
| `react-hook-form` | ^7.54.2 | Form handling |
| `zod` | ^3.24.1 | Schema validation |
| `remark` + plugins | various | Markdown processing |
| `isomorphic-dompurify` | ^3.22.0 | HTML sanitization |
| `lucide-react` | ^0.468.0 | Icon library |
| `@vercel/analytics` | ^1.4.1 | Vercel analytics |

---

## 17. Deployment

- **Platform:** Vercel
- **Domain:** zunaidmullick.vercel.app
- **Build command:** `next build`
- **Output:** `.next/` (auto-detected by Vercel)
- **Environment variables:** Must be set in Vercel dashboard (see Section 4)

---

## 18. Important Files Quick Reference

| File | Purpose |
|---|---|
| `config/site.ts` | Change site name, URL, description, social links |
| `config/projects.ts` | Add/edit/remove portfolio projects |
| `config/skills.ts` | Add/edit/remove skills |
| `config/experience.ts` | Add/edit education & certifications |
| `config/socials.ts` | Update social media links |
| `config/routes.ts` | Modify navbar navigation items |
| `config/pages.ts` | Update page titles, descriptions, SEO metadata |
| `config/constants.ts` | Add new valid skill/category/page types |
| `app/globals.css` | Modify design tokens (colors, spacing, radius) |
| `tailwind.config.js` | Extend Tailwind theme |
| `middleware.ts` | Modify auth guard logic |
| `.env.local` | Set secrets (SMTP, Supabase, Analytics) |

---
