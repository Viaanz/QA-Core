# Changelog

## Add the QA-Core website

2026-12-23 22:24 · Vianz · [`f6fc301`](https://github.com/Viaanz/QA-Core/commit/f6fc30156f34b0ef6d75bc86f8544a8c4a6f8b16)

Changes: extends the README with setup steps, a map of the source files, steps for adding a language and testing notes.
Introduces: an Astro site for a fictional cloud platform. The public page has a header, hero, services, pricing, sample quotes, questions, a contact form and a footer. Sign-up and sign-in lead to a panel with servers, usage charts, invoices, users and settings. All texts are in src/locales and all data stays in the browser.

**Files:**

- added: `.gitignore`
- modified: `README.md`
- added: `astro.config.mjs`
- added: `package-lock.json`
- added: `package.json`
- added: `public/favicon.svg`
- added: `src/components/forms/AuthCard.astro`
- added: `src/components/forms/Field.astro`
- added: `src/components/layout/Footer.astro`
- added: `src/components/layout/Header.astro`
- added: `src/components/layout/Logo.astro`
- added: `src/components/sections/Contact.astro`
- added: `src/components/sections/Faq.astro`
- added: `src/components/sections/Hero.astro`
- added: `src/components/sections/Pricing.astro`
- added: `src/components/sections/Racks.astro`
- added: `src/components/sections/Services.astro`
- added: `src/components/sections/Testimonials.astro`
- added: `src/components/sections/Workflow.astro`
- added: `src/data/catalog.ts`
- …and 23 more

## Simplify changelog header

2026-12-23 20:56 · Viaanz · [`7bf30aa`](https://github.com/Viaanz/QA-Core/commit/7bf30aaaabd65cd33d1798a4ba68ca40608f4f2c)

Changes: removes the note under the changelog title.

**Files:**

- modified: `scripts/changelog.py`

## Add automatic changelog

2026-12-23 20:53 · Viaanz · [`30f05f9`](https://github.com/Viaanz/QA-Core/commit/30f05f9d0404a38c8acbc7aa174c39024093641d)

Changes: first commit, sets up the repository structure.
Introduces: a workflow that records the description and file list of every commit in CHANGELOG.md after each push to main, and a README with a commit description template.

**Files:**

- added: `.github/workflows/changelog.yml`
- added: `README.md`
- added: `scripts/changelog.py`
