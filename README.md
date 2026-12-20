# NeuroChallenge Website

An English-language product website for the NeuroChallenge cognitive and behavioral analytics platform.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide React

## Getting started

Requirements: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

GitHub Actions runs both checks on pushes to `main` and pull requests targeting `main`.

## Project structure

- `src/App.tsx` — homepage sections and interactions
- `src/App.css` — component and responsive layout styles
- `src/styles/tokens.css` — design tokens
- `src/styles/typography.css` — type system
- `src/styles/global.css` — global styles
- `public/` — public brand and browser assets

## Product-content safeguards

This site is a product-focused demo, not a catalogue of every NeuroChallenge product or service.

- Describe only the currently supported single-channel EEG setup and webcam-based gaze capture with calibration.
- Do not imply EEG and eye-tracking synchronization unless the engineering team confirms it.
- Treat AI-assisted reporting as an available output, without inventing model capabilities or validated outcomes.
- Do not make clinical diagnostic, hiring suitability or treatment-effect claims.
- The dashboard in the hero is explicitly an illustrative interface concept, not a screenshot of the current application.
- Customer names, logos, study data and case-study claims require approval before publication.

## Before public launch

1. Replace the provisional logo artwork with the approved original brand asset.
2. Replace the illustrative dashboard with approved product screenshots.
3. Confirm device compatibility and technical descriptions with the product/engineering team.
4. Confirm the public contact address and connect the demo form to an approved submission workflow.
5. Set the production domain, canonical URL, sitemap and analytics/privacy configuration.
