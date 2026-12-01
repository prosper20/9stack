<p align="center">
  <img src="docs/screenshots/home.jpg" alt="9stack homepage" width="100%" />
</p>

# 9stack: Software Agency Website

The marketing website and portfolio for **9stack**, a software development agency. It shows the agency's services, client case studies, process and blog.

**Live:** [9stack.vercel.app](https://9stack.vercel.app)

## Overview

9stack builds websites and software products for businesses. This site is the agency's front door. It needed to look premium, load fast and make it easy for the team to add new case studies and blog posts. Client work featured here includes [Ecomorph Projects](https://www.ecomorphprojectsltd.com), Ol'clare Homes and [Fandynice](https://fandynice.vercel.app).

## Features

- **Portfolio and case studies**: project data lives in one typed data file (`src/lib/data/projects.ts`), and each project gets a dynamic `/projects/[slug]` page.
- **Blog powered by Medium**: posts are pulled from the team's Medium RSS feed at request time. The cover image and reading time are taken from each post, so there is no CMS to maintain.
- **Services, Why Us and process pages**, with Framer Motion scroll animations and Recharts visuals.
- **Responsive, SEO-ready layout**: Open Graph/Twitter metadata through the Next.js Metadata API, and mobile-first Tailwind styling.
- Contact section, privacy policy, and team and jobs pages.

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling and motion | Tailwind CSS 4, Framer Motion |
| UI | Heroicons, Lucide, React Icons, Recharts |
| Content | Typed data modules, Medium RSS (via rss2json) |
| Hosting | Vercel |

## Screenshots

| Portfolio | Services |
|---|---|
| ![Portfolio](docs/screenshots/portfolio.jpg) | ![Services](docs/screenshots/services.jpg) |
| **Case study page** | **Mobile** |
| ![Case study](docs/screenshots/case-study.jpg) | <img src="docs/screenshots/mobile.jpg" alt="Mobile" width="260" /> |

## Getting started

```bash
git clone https://github.com/prosper20/9stack.git
cd 9stack
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

### Project structure

```
src/
  app/            # routes: /, /services, /why-us, /projects/[slug], /blog/[slug], ...
  components/     # page sections (Hero, ServicesSection, ProjectsGrid, Stats, ...)
  lib/data/       # projects, blogs and the Medium feed loader
```

## Author

Built by the 9stack engineering team. **Bobson Prosper Paebi** ([@prosper20](https://github.com/prosper20)) is a software engineer at 9stack and co-developed the site: pages, components, the Medium-powered blog and deployment. Portfolio: [bubstack-dev.vercel.app](https://bubstack-dev.vercel.app)
