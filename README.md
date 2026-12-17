# Mahmoud Mohamed | Research Journey

A bilingual academic website documenting my master's research journey in artificial intelligence, Arabic NLP, and the factual reliability of large language models.

Built with Angular and TypeScript, the platform combines a modern academic identity with a scalable, data-driven frontend architecture.

## Research Focus

- Hallucination Detection in Arabic Question Answering
- Factual Answer Selection
- Factual Reliability of Large Language Models
- Arabic Natural Language Processing

## Features

- Dynamic research roadmap and academic milestones
- Interactive research timeline with category filtering
- Research journal with search and filtering
- Individual journal entries with shareable URLs
- English and Arabic localization with RTL support
- Light, dark, and system theme modes
- Responsive layouts across mobile, tablet, and desktop
- Dynamic page metadata and social sharing support

## Tech Stack

- Angular
- TypeScript
- SCSS
- Angular Signals
- RxJS
- ngx-translate
- Lucide Icons

## Architecture

The application follows a modular, feature-based architecture with a clear separation between core services, shared components, layouts, and features.

```text
src/app/
├── core/
├── shared/
├── layout/
└── features/
    ├── home/
    ├── journey/
    └── journal/
```

Research content is managed through bilingual JSON files, allowing milestones and journal entries to be updated independently of the UI.

## Getting Started

```bash
npm ci
npm start
```

Open `http://localhost:4200`.

### Production Build

```bash
npm run build
```

## Author

**Mahmoud Mohamed**

Software Engineer & Master's Researcher

- [Portfolio](https://mahmoud-mohamed-portfolio.vercel.app/)
- [LinkedIn](https://www.linkedin.com/in/mahmoud-mo-mahmoud/)
- [GitHub](https://github.com/MahmoudMo99)

---

Documenting the journey, not just the destination.
