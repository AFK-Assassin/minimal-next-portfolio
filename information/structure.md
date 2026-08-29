# Project Directory Structure

```
minimal-next-portfolio/
├── app/
│   ├── (root)/
│   │   ├── blogs/
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── experience/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── [projectId]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── resume/
│   │   │   └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── admin/
│   │   ├── create/
│   │   │   └── page.tsx
│   │   ├── edit/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── manifest.ts
│   └── sitemap.ts
├── assets/
│   └── fonts/
│       └── CalSans-SemiBold.woff2
├── components/
│   ├── admin/
│   │   └── auth-guard.tsx
│   ├── blogs/
│   ├── common/
│   │   ├── analytics.tsx
│   │   ├── animated-section.tsx
│   │   ├── icons.tsx
│   │   ├── main-nav.tsx
│   │   ├── mobile-nav.tsx
│   │   ├── mode-toggle.tsx
│   │   ├── page-container.tsx
│   │   ├── page-header.tsx
│   │   ├── site-footer.tsx
│   │   └── theme-provider.tsx
│   ├── contact/
│   │   └── github-redirect-card.tsx
│   ├── experience/
│   │   ├── experience-card.tsx
│   │   └── timeline.tsx
│   ├── forms/
│   │   └── contact-form.tsx
│   ├── modals/
│   │   └── custom-modal.tsx
│   ├── projects/
│   │   ├── exp-description.tsx
│   │   ├── project-card.tsx
│   │   └── projects-client.tsx
│   ├── skills/
│   │   ├── rating.tsx
│   │   └── skills-card.tsx
│   └── ui/
│       ├── accordion.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── chip-container.tsx
│       ├── chip.tsx
│       ├── custom-tooltip.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── form.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── modal.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── toast.tsx
│       ├── toaster.tsx
│       └── tooltip.tsx
├── config/
│   ├── constants.ts
│   ├── experience.ts
│   ├── pages.ts
│   ├── projects.ts
│   ├── routes.ts
│   ├── site.ts
│   ├── skills.ts
│   └── socials.ts
├── hooks/
│   ├── use-lock-body.ts
│   └── use-modal-store.ts
├── information/
│   ├── overview.md
│   └── structure.md
├── lib/
│   ├── blogs.ts
│   ├── supabase.ts
│   └── utils.ts
├── providers/
│   ├── animation-provider.tsx
│   └── modal-provider.tsx
├── public/
│   ├── Cv_updated.pdf
│   ├── Muscle-fit-academy.png
│   ├── github-placeholder.svg
│   ├── logo.png
│   ├── profile-img.png
│   ├── rentooz.png
│   ├── resume-builder.png
│   ├── robots.txt
│   ├── next.svg
│   └── vercel.svg
├── .env.example
├── components.json
├── memory.md
├── next.config.js
├── package.json
├── postcss.config.js
├── proxy.ts
├── tailwind.config.js
└── tsconfig.json
```
