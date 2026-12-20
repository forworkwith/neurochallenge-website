# Phase 5 — Functionality & QA

## Automated checks

Run these from the repository root:

```bash
npm ci
npm run lint
npm test
npm run build
```

- ESLint checks the React/TypeScript source.
- `npm test` runs dependency-free smoke checks for in-page navigation targets, referenced public assets, the three report wrappers, all 55 report segments, the public EEG report's raw-data link, and key form/report accessibility wiring.
- `npm run build` runs TypeScript project checks and creates the production Vite build.

The smoke checks are also included in GitHub Actions for pushes and pull requests to `main`.

## Manual browser checks

Run `npm run dev -- --host 0.0.0.0`, then open the forwarded Vite port.

### Desktop
- [ ] Header navigation scrolls to each section.
- [ ] Both hero calls to action reach the correct sections.
- [ ] Dashboard image loads.
- [ ] Heatmap video loads, plays, pauses and displays controls.
- [ ] Each report selector changes the report preview and selected state.
- [ ] Each full-report link opens the corresponding sample.
- [ ] FAQ disclosures open and close.
- [ ] Contact form validates required fields and email format.
- [ ] With no Formspree endpoint configured, submitting shows the not-connected message and does not claim success.
- [ ] With a real endpoint configured, submit a test request and verify receipt in Formspree and the approved team inbox.

### Mobile and accessibility
- [ ] Test at 320px, 375px and 768px viewport widths; no horizontal page overflow.
- [ ] Mobile navigation opens, closes and closes after a navigation link is selected.
- [ ] Report selector remains usable with touch/keyboard.
- [ ] Keyboard-only navigation has a visible focus indicator.
- [ ] Skip-to-content link is available on focus.
- [ ] Reduced-motion preference is respected.
- [ ] Browser zoom at 200% does not hide essential controls or text.

## Known limitations / not certified by these checks

- The automated checks are static smoke tests; they do not simulate a real browser, verify pixel-perfect responsive layout, or test real Formspree delivery.
- The combined report segments still require a complete privacy, consent and content-permission audit.
- Git history may retain data that has since been removed from the current branch.
- Final production readiness still depends on product-team confirmation of technical claims and approval of the sample assets.
