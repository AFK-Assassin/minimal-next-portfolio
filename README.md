<div align="center">
  <img src="public/profile-img.png" alt="Zunaid Mullick" width="120" style="border-radius: 50%;" />

  # Zunaid Mullick
  ### Software Engineer & Full-Stack / Backend Developer

  <p align="center">
    <a href="https://zunaidmullick.vercel.app">🌐 Live Portfolio</a> •
    <a href="https://github.com/AFK-Assassin">🐙 GitHub</a> •
    <a href="https://www.linkedin.com/in/zunaid-mullick-a9b9a6305">💼 LinkedIn</a> •
    <a href="mailto:zunaidmullick.engineer@gmail.com">✉️ Email</a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js%2016-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  </p>
</div>

---

## 📌 About The Project

A high-performance, modern developer portfolio and dynamic blog CMS built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**. 

Designed to present full-stack software engineering projects, technical skill proficiencies, academic background, certifications, and technical blogs with a clean, responsive UI and fluid animations.

### ⚡ Key Highlights
- **🚀 Ultra Fast**: Built on Next.js 16 with Turbopack, App Router, and SSR optimization.
- **🎨 Modern Design System**: Responsive dark/light theme toggle, custom typography, HSL color tokens, and Radix UI primitives.
- **✨ Fluid Micro-Interactions**: Smooth entrance and hover animations using Framer Motion.
- **📝 Dynamic Blog CMS**: Complete blog management system powered by **Supabase Auth + Database** and an authenticated Admin portal.
- **📬 Reliable Contact System**: Serverless API route with direct SMTP delivery via Nodemailer.
- **🎯 Full SEO & AEO Optimization**: OpenGraph metadata, structured JSON-LD data, dynamic sitemap generation, and PWA manifest.

---

## 🛠️ Tech Stack

### Frontend & UI
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) with `tailwindcss-animate`
- **UI Primitives**: [Radix UI](https://www.radix-ui.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)

### Backend, CMS & Services
- **Database & Auth**: [Supabase](https://supabase.com/) (`@supabase/ssr` & `@supabase/supabase-js`)
- **Email Delivery**: [Nodemailer](https://nodemailer.com/) (Gmail SMTP API)
- **Markdown Pipeline**: `remark`, `remark-gfm`, `remark-prism`, `remark-html`, `gray-matter`
- **Validation**: [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/)
- **Sanitization**: `isomorphic-dompurify`
- **Deployment & Analytics**: [Vercel](https://vercel.com) & Google Analytics

---

## 📂 Project Showcase

| Project | Category | Tech Stack | Highlights |
|---|---|---|---|
| **Muscle Fit Academy** | Full Stack, Web Dev | React, Vite, Node.js, Express, MongoDB, JWT | Scalable fitness portal with member subscriptions, workout routines, and role-based auth. |
| **AI Code Reviewer** | Full Stack, Web Dev | React, Node.js, Express, Gemini API, Prism.js | Real-time code analysis tool integrating Gemini LLM for automated bug detection and scoring. |
| **Interactive ATS Resume Builder** | Frontend, UI/UX | React, JavaScript, Tailwind CSS | Dynamic CV creator with real-time formatting controls and ATS-friendly PDF generation. |
| **Rentooz Marketplace** | Full Stack | React, Flask, TypeScript, Python, SQLite, JWT | Peer-to-peer item rental platform with 6+ RESTful CRUD APIs and administrative dashboard. |
| **Jarvis AI Voice Assistant** | Backend, Web Dev | Python, SpeechRecognition, Gemini API | Hands-free voice automation agent for web navigation, query handling, and desktop tasks. |
| **Social Feed REST API** | Backend | Node.js, Express.js, MongoDB, JWT | Scalable social feed microservice featuring cursor pagination, indexing, and token security. |
| **Flask Dynamic Blog & CMS** | Full Stack | Python, Flask, SQLite, Bootstrap | Content platform with user authentication, session security, and full CRUD authoring. |
| **Enterprise Directory Portal** | Full Stack | JavaScript, Node.js, Express.js | Organizational personnel management system with dynamic search and hierarchy tracking. |

---

## 🏛️ Application Architecture

```
minimal-next-portfolio/
├── app/
│   ├── (root)/                    # Public client routes
│   │   ├── layout.tsx             # Global Navbar + Footer layout
│   │   ├── page.tsx               # Home (Hero, Featured Projects & Skills)
│   │   ├── projects/              # Projects gallery & dynamic detail routes
│   │   ├── experience/            # Education & journey timeline
│   │   ├── skills/                # Full technical skills grid
│   │   ├── blogs/                 # Supabase-backed blog listing & article view
│   │   ├── contact/               # Contact form with SMTP integration
│   │   └── resume/                # Resume display & download
│   ├── admin/                     # Protected Admin CMS Portal
│   │   ├── login/                 # Supabase admin authentication
│   │   ├── create/                # Markdown blog editor
│   │   ├── edit/[id]/             # Blog update interface
│   │   └── page.tsx               # Admin article dashboard
│   ├── api/
│   │   └── contact/route.ts       # Contact API endpoint (Nodemailer)
│   ├── globals.css                # Design system & CSS custom properties
│   ├── layout.tsx                 # Root layout & providers
│   ├── manifest.ts                # PWA manifest generator
│   └── sitemap.ts                 # Dynamic sitemap generator
├── components/                    # Modular UI and domain components
│   ├── admin/                     # Admin route guards and form controllers
│   ├── common/                    # Navigation, theme toggle, icons, analytics
│   ├── forms/                     # Zod-validated input forms
│   ├── projects/                  # Project cards and filterable grid
│   └── ui/                        # Radix UI primitives (buttons, modals, tabs, toasts)
├── config/                        # Static metadata & content configurations
│   ├── site.ts                    # Site configuration and social URLs
│   ├── projects.ts                # Portfolio projects catalog
│   ├── skills.ts                  # Categorized skills and ratings
│   ├── experience.ts              # Academic qualifications and certifications
│   └── routes.ts                  # Global navigation links
├── lib/                           # Utility helpers & Supabase client
├── proxy.ts                       # Next.js 16 route proxy & auth guard
└── public/                        # Optimized static assets & project media
```

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/AFK-Assassin/minimal-next-portfolio.git
cd minimal-next-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
# Email Configuration (Nodemailer SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Supabase CMS (Required for Blog Management)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Analytics (Optional)
NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID=G-XXXXXXXXXX

# Resume Link (Optional)
NEXT_PUBLIC_RESUME_LINK=/Cv_updated.pdf
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the portfolio.

---

## 🚢 Deployment

The easiest way to deploy this portfolio is using **[Vercel](https://vercel.com)**:

1. Push your repository to GitHub.
2. Import the project in Vercel Dashboard.
3. Configure the environment variables listed above.
4. Click **Deploy**.

---

## 👤 Author

**Zunaid Mullick**
- **Website**: [zunaidmullick.vercel.app](https://zunaidmullick.vercel.app)
- **GitHub**: [@AFK-Assassin](https://github.com/AFK-Assassin)
- **LinkedIn**: [Zunaid Mullick](https://www.linkedin.com/in/zunaid-mullick-a9b9a6305)
- **Email**: [zunaidmullick.engineer@gmail.com](mailto:zunaidmullick.engineer@gmail.com)

---

## 📄 License

This project is licensed under the MIT License.
