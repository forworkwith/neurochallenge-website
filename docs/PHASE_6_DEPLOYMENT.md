# Phase 6 — Deployment and launch preparation

## Current build configuration

- Framework: React + TypeScript + Vite.
- Production output directory: `dist/`.
- Build command: `npm run build`.
- Dependency installation: `npm ci`.
- Client-side environment variable required for the demo form: `VITE_FORMSPREE_ENDPOINT`.
- Public static assets are served from `public/` and copied to the build output root.

## Deploy to a static hosting provider

The project is a static Vite application and can be deployed to a static host such as Netlify or Vercel.

1. Import the GitHub repository: `forworkwith/neurochallenge-website`.
2. Select the `main` branch.
3. Set the build command to `npm run build`.
4. Set the publish/output directory to `dist`.
5. Add `VITE_FORMSPREE_ENDPOINT` in the provider's project environment variables after the real Formspree endpoint has been created and approved.
6. Trigger a fresh production deployment after setting environment variables.
7. Test the production URL on desktop and mobile, including a real demo-request submission.

Do not set a canonical URL, sitemap URL or social preview image until the production domain and approved image are known.

## Before connecting a custom domain

- Confirm the domain is controlled by the NeuroChallenge team.
- Configure DNS records exactly as instructed by the hosting provider.
- Enable HTTPS in the hosting provider and wait for certificate issuance.
- Test both apex and www hostnames, then choose one canonical hostname and redirect the other.
- Update canonical and Open Graph URL metadata once the canonical URL is final.

## Launch gate — do not skip

The current GitHub repository is public. Before public marketing launch, the team must resolve the previously identified exposure of participant data/raw EEG material in older Git history. Removing files from the latest branch is not equivalent to purging Git history. Coordinate a reviewed history rewrite or other approved remediation, and rotate any credentials that may have been exposed.

Also complete the combined-report segment privacy/consent audit and obtain product-team approval for every public screenshot, video and report.

## Rollback

- Keep the previous successful production deployment available in the hosting provider.
- For a failed release, redeploy the previous successful deployment rather than editing production files manually.
- After rollback, verify the homepage, sample reports, static media and demo-request form.

## Current release status

This document prepares the repository for deployment but does not deploy it. A production domain, hosting provider, real Formspree endpoint and final privacy/content approvals are still required.
