# NOCTURNE Studio

<p align="center">
  <strong>ENGINEER YOUR SOUND. DEFINE YOUR IDENTITY.</strong>
</p>

<p align="center">
  A premium recording studio website built for modern heavy music.
  <br />
  Designed for metalcore, djent and the next generation of heavy music artists.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4.0-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge&logo=vercel" alt="Vercel" />
</p>

---

## About NOCTURNE

NOCTURNE is a modern recording studio website concept built around the sound and culture of heavy music.

The platform provides musicians with an immersive experience to explore recording services, discover production packages and request studio sessions.

With a dark industrial visual identity, bold typography and a premium aesthetic, NOCTURNE is designed to reflect the intensity and precision of modern heavy music production.

## Features

- **Premium Studio Website** – Dark industrial design with a distinctive visual identity.
- **Homepage** – Dedicated landing page introducing the studio and its services.
- **Recording Services** – Dedicated pages for metalcore recording, djent production and other studio services.
- **Mixing & Mastering** – Service information for professional audio production.
- **Pricing & Packages** – Dedicated pricing page showcasing available recording packages.
- **Booking System** – Interactive booking form with package preselection.
- **Contact Page** – Dedicated contact experience for prospective clients.
- **Portfolio** – Showcase for studio work and productions.
- **Responsive Design** – Optimised layouts for desktop, tablet and mobile.
- **SEO Metadata** – Page-specific metadata for improved search engine visibility.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling and responsive layouts |
| Turbopack | Development and production build tooling |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control |

## Project Structure

```text
nocturne/
│
├── app/
│   ├── book/
│   ├── contact/
│   ├── djent-production/
│   ├── metalcore-recording/
│   ├── portfolio/
│   ├── pricing/
│   ├── services/
│   ├── studio/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── booking/
│   │   └── booking-form.tsx
│   └── ui/
│       └── page-hero.tsx
│
├── public/
│   └── assets/
│
├── docs/
│   └── screenshots/
│
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

*Note: This is a simplified project overview.*

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the repository

```bash
git clone https://github.com/shadowshotYT/nocturne_studio.git
```

### 2. Navigate into the project

```bash
cd nocturne_studio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

The development server supports hot reloading, allowing changes to appear automatically as you edit the application.

## Production Build

To create an optimised production build:

```bash
npm run build
```

To run the production server locally:

```bash
npm run start
```

## Deployment

NOCTURNE is configured for deployment through [Vercel](https://vercel.com/).

Deployment workflow:

1. Push changes to the GitHub repository.
2. Vercel detects the latest commit.
3. Dependencies are installed.
4. Next.js generates the production build.
5. Vercel deploys the application.

Production builds are verified using:

```bash
npm run build
```

## Design Philosophy

NOCTURNE uses a visual direction inspired by modern heavy music production.

Key design principles:

- Dark, industrial-inspired interfaces.
- High-contrast typography.
- Bold visual hierarchy.
- Premium recording studio aesthetics.
- Purposeful animations and interactions.
- Responsive, accessible layouts.

The goal is to create a digital presence that feels as considered and powerful as the music being produced.

## Future Development

Potential future enhancements:

- [ ] Online booking management and availability.
- [ ] Automated booking confirmation emails.
- [ ] Secure payment integration and deposits.
- [ ] Artist accounts and booking history.
- [ ] Audio previews and production showcases.
- [ ] CMS integration for managing portfolio content.
- [ ] Customer testimonials and reviews.
- [ ] Analytics and conversion tracking.

## Repository

**GitHub:** [shadowshotYT/nocturne_studio](https://github.com/shadowshotYT/nocturne_studio)

---

<p align="center">
  <strong>NOCTURNE STUDIO</strong>
  <br />
  <em>Engineered for the heavier side of music.</em>
</p>