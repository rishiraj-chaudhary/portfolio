# Portfolio

Personal portfolio for Rishiraj Chaudhary. Next.js (App Router), TypeScript, Tailwind CSS, Motion.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All copy, projects, skills, journey stops and stats live in `content/data.ts`.
Components in `components/` only render that data.

The GitHub section fetches the public API at build/revalidate time (hourly) and falls back to the static snapshot in `content/data.ts`.
LeetCode numbers are a dated snapshot in the same file.
