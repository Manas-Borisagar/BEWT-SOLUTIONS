# Lab 19 — Next.js Setup and Project Structure

Covers Practicals 1–4 in [lab19-app](lab19-app):
1. **(A)** Created using `npx create-next-app@latest lab19-app`
2. **(A)** Default App Router project structure
3. **(A)** Updated `app/page.tsx` to display `"Hello World from Next Application"`
4. **(B)** Project Structure Note (below)

## Commands

```bash
npx create-next-app@latest lab19-app
cd lab19-app
npm run dev
```

## Detailed Note on Next.js Project Structure

- **`app/`**: App Router directory. Every folder becomes a URL route.
  - **`app/layout.tsx`**: Root layout wrapping all pages (`<html>` and `<body>`).
  - **`app/page.tsx`**: Home page rendered at `/`.
  - **`app/globals.css`**: Global stylesheet imported in `layout.tsx`.
  - **`app/page.module.css`**: CSS Module scoped to `page.tsx`.
- **`public/`**: Static assets (images, icons, SVGs) served directly from `/`.
- **`package.json`**: Lists project scripts (`dev`, `build`, `start`, `lint`) and dependencies (`next`, `react`, `react-dom`).
- **`next.config.ts`**: Next.js configuration file (images, redirects, headers, etc.).
- **`tsconfig.json`**: TypeScript compiler settings and path aliases (`@/*`).
- **`eslint.config.mjs`**: ESLint rules for Next.js and TypeScript.
