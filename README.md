# Shohayota — Community Impact Website

Shohayota is a responsive nonprofit/NGO website built with Next.js for a Bangladesh-based community organization. The project presents a polished public-facing experience for showcasing programs, impact stories, events, and ways to get involved.

This repository is designed as a frontend demo and portfolio-style implementation. The content is illustrative and the forms are intentionally frontend-only; they validate input in the browser but do not submit data to real services.

## Features

- Responsive homepage with hero section, impact stats, focus areas, and featured work
- Dedicated pages for About, Programs, Projects, News, Events, Careers, Volunteer, Donate, and Contact
- Search, filtering, and detail views for programs and projects
- Reusable components for cards, forms, UI sections, navigation, and breadcrumbs
- Accessibility-minded layout patterns, custom loading/error states, and fallback image handling
- Metadata and page structure for better SEO and sharing previews

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons
- Static JSON-driven content under `src/data`

## Prerequisites

- Node.js 20.9 or newer
- npm

## Run Locally

```bash
npm install
npm run dev
```

Then open:

- http://localhost:3000

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Project Structure

```text
src/
  app/          Route pages, metadata, layouts, loading/error states
  components/  Shared UI, cards, forms, navigation
  data/         Demo content and profile data
  lib/          Utility helpers
  types/        Shared TypeScript types
public/        Static assets
```

## Notes for Production Use

This project is a front-end concept and should not be treated as a fully live service yet. Before deployment as a real organization website, make sure to:

1. Replace sample organization details, statistics, partner names, and contact info with verified data.
2. Connect forms to trusted backend services with validation and abuse protection.
3. Implement real donation processing and verify secure server-side payment flows.
4. Replace placeholder media with licensed assets and configure production hosting.
5. Add privacy policies, consent handling, analytics, and monitoring for a live environment.

## Deployment

This app can be deployed on any Node.js-compatible platform or a Next.js hosting provider. Run the validation commands before publishing:

```bash
npm run lint
npm run typecheck
npm run build
```
