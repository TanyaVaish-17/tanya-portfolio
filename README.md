<div align="center">

# Tanya Vaish - Portfolio

**An editorial-style developer portfolio where every project takes over the page.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Portfolio-E5422B?style=for-the-badge)](https://tanya-portfolio-pi.vercel.app/)
![Next.js](https://img.shields.io/badge/Next.js_16-15120F?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

<img src="docs/preview.png" alt="Portfolio preview" width="100%" />

<img src="docs/projects.png" alt="Project takeover scrolling" width="100%" />

</div>

---

## About

A personal portfolio built to feel like a printed magazine rather than a template: cream paper, oversized serif type, hard-edged shadows and one sharp accent color. Instead of a grid of project cards, each project gets its own full section, and the whole page changes color as you scroll from one project to the next.

## Highlights

- **Project takeover scrolling** — each project pins its story on the left while its screenshots scroll on the right, and the section background, text and accent colors switch to that project's own palette
- **Editorial hero** — giant name that reacts to the mouse, rotating availability badge, sliding role line and a scrolling skills band
- **Label cursor** — custom cursor that grows and shows labels like "Visit" and "Open" over key links
- **Blend-mode navigation** — the navbar inverts automatically so it stays readable on every background color
- **Editorial sections** — About, Skills, Education, Achievements and Contact laid out as numbered lists with thin rules
- **Polish** — intro loading curtain, scroll progress bar, paper grain overlay, resume preview modal and back-to-top button
- **Responsive** — stacked layout and a full-screen menu on mobile

## Featured Projects

| # | Project | Stack | Links |
|---|---|---|---|
| 01 | **KisanSathi** — virtual queue management for mandis | MERN, Socket.IO, JWT | [Live](https://kisan-sathi-bay.vercel.app/) · [Code](https://github.com/TanyaVaish-17/KisanSathi) |
| 02 | **MARVO** — marine intelligence and safety decisions for fishers | React, FastAPI, LangGraph, Mapbox | [Live](https://marvo-red.vercel.app/) · [Code](https://github.com/akshatog/MARVO) |
| 03 | **LawSetu** — AI legal assistant | Full-stack, AI | See portfolio |
| 04 | **GolfGives** — golf platform | Full-stack, Next.js | See portfolio |
| 05 | **K-Click Booth** — photo booth app | Frontend, React | See portfolio |

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI |
| TypeScript | Type safety |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations and scroll effects |
| Lucide React | Icons |
| clsx and tailwind-merge | Class utilities |

Fonts: Instrument Serif, Inter Tight and JetBrains Mono, loaded from Google Fonts.

## Getting Started

### Prerequisites

- Node.js 22.x
- npm

### Run locally

```bash
git clone https://github.com/TanyaVaish-17/tanya-portfolio.git
cd tanya-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

### Production build

```bash
npm run build
npm start
```

## Project Structure

```text
tanya-portfolio/
├── docs/
│   ├── preview.png
│   └── projects.png
├── public/
│   ├── projects/
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   ├── AchievementsSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── ui/
│   │   │   ├── Editorial.tsx
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── LoadingScreen.tsx
│   │   │   ├── ScrollProgress.tsx
│   │   │   ├── BackgroundEffects.tsx
│   │   │   └── BackToTop.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── data.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Customizing

- **Content** — all text data (projects, skills, education, achievements, links) lives in `src/lib/data.ts`
- **Adding a project** — add an entry to `PROJECTS` with its screenshots in `public/projects/`; set `theme` (`bg`, `ink`, `accent`) to choose the colors the page changes to
- **Global colors** — edit the CSS variables at the top of `src/app/globals.css`
- **Resume** — replace `public/resume.pdf`

## Deployment

Deployed on **Vercel**. Every push to the main branch redeploys automatically.

Live: https://tanya-portfolio-pi.vercel.app/

## Connect

- GitHub: [TanyaVaish-17](https://github.com/TanyaVaish-17)
- LinkedIn: [Tanya Vaish](https://linkedin.com/in/tanya-vaish07)
- Email: tanyavaish05@gmail.com

---

<div align="center">

Designed and built by Tanya Vaish

</div>