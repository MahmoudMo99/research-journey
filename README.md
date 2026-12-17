# Mahmoud Mohamed | Research Journey

A bilingual academic website documenting my master's research journey in artificial intelligence, Arabic NLP, and the factual reliability of large language models.

Built with Angular and TypeScript, the platform combines a modern academic identity with a scalable, data-driven frontend architecture, focusing on usability, accessibility, and maintainability.

<p align="center">
  <a href="https://mahmoud-research.vercel.app/">
    <strong>Live Website</strong>
  </a>
  ·
  <a href="https://mahmoud-mohamed-portfolio.vercel.app/">
    Portfolio
  </a>
  ·
  <a href="https://github.com/MahmoudMo99">
    GitHub
  </a>
</p>

## Research Focus

- Hallucination Detection in Arabic Question Answering
- Factual Answer Selection
- Factual Reliability of Large Language Models
- Arabic Natural Language Processing

## Features

### Research Experience

- Dynamic research roadmap and academic milestones
- Interactive research timeline with category filtering
- Research journal with search and filtering
- Individual journal entries with shareable URLs
- Automatically calculated reading time
- Article reading progress indicator

### User Experience

- English and Arabic localization with RTL support
- Light, dark, and system theme modes
- Persistent language and theme preferences
- Responsive layouts across mobile, tablet, and desktop
- Smooth page transitions and menu animations
- Back-to-top navigation
- Skeleton loading states
- Custom 404 page
- Keyboard accessibility and reduced-motion support

### SEO & Performance

- Dynamic page titles and metadata
- Canonical URL management
- Open Graph and Twitter Card metadata
- Automatic sitemap generation during production builds
- Search engine crawling configuration via `robots.txt`
- Lazy-loaded feature routes
- Early theme initialization to minimize theme flashing

## Tech Stack

- Angular
- TypeScript
- SCSS
- Angular Signals
- RxJS
- ngx-translate
- Lucide Icons
- Vitest
- Vercel

## Architecture

The application follows a modular, feature-based architecture with a clear separation between core services, shared components, utilities, layouts, and features.

```text
src/app/
├── core/
│   ├── constants/
│   ├── models/
│   └── services/
├── shared/
│   ├── components/
│   └── utils/
├── layout/
│   ├── header/
│   └── footer/
└── features/
    ├── home/
    ├── journey/
    ├── journal/
    └── not-found/
```

Research content is managed through bilingual JSON files, allowing academic milestones and journal entries to be updated independently of the UI.

```text
public/
├── data/
│   ├── research-progress.json
│   └── research-journal.json
├── i18n/
│   ├── en.json
│   └── ar.json
├── images/
└── robots.txt
```

The sitemap is automatically generated from the journal data before each production build.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/MahmoudMo99/research-journey.git
cd research-journey
```

Install dependencies and start the development server:

```bash
npm ci
npm start
```

Open `http://localhost:4200`.

### Production Build

```bash
npm run build
```

### Run Tests

```bash
npm test
```

### Generate Sitemap

```bash
npm run generate:sitemap
```

## Deployment

The application is deployed on Vercel with automatic deployments from GitHub and support for Angular client-side routing.

**Live Website:** https://mahmoud-research.vercel.app/

## Author

**Mahmoud Mohamed**

Software Engineer & Master's Researcher

- [Portfolio](https://mahmoud-mohamed-portfolio.vercel.app/)
- [LinkedIn](https://www.linkedin.com/in/mahmoud-mo-mahmoud/)
- [GitHub](https://github.com/MahmoudMo99)

---

_Documenting the journey, not just the destination._
