# Lab 24 — Middleware & Configuring NextJS Application

Covers Practicals 1–4 in [lab24-app](lab24-app):
1. **(A)** `middleware.ts` redirects `/items` to `/items?pageNo=0` when `pageNo` is missing.
2. **(B)** `middleware.ts` checks `token` on `/dashboard` and redirects to `/login` if missing.
3. **(C)** `middleware.ts` refreshes an expired token (`token=expired`) by setting a new `httpOnly` `token` cookie.
4. **(A)** `next.config.ts` demonstrates `images.unoptimized`, `redirects()`, and `headers()`.

## Run

```bash
cd Lab-24/lab24-app
npm run dev
```
