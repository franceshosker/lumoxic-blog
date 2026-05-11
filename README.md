# Lumoxic AI Blog

Research blog for **Lumoxic AI**, a startup focused on luminous energy computing -- training AI using light rays, where photon bounces at different angles produce binary data through the Luminous Natural Bounce Engine (LNBE).

## Pages

- `/` -- Blog home with post grid
- `/posts/[slug]` -- Individual blog post pages
- `/categories` -- Filter posts by category (Research, Engineering, Company News, Tutorial)
- `/team` -- Team member profiles
- `/newsletter` -- Email subscription and past newsletter archive

## Tech Stack

- Next.js 16 (App Router, static export)
- React 19
- TypeScript
- Tailwind CSS 4

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output is generated in the `out/` directory.

## Deployment

Deployed automatically to GitHub Pages via the included GitHub Actions workflow on push to `main`.
