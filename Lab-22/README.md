# Lab 22 — Route Groups & Dynamic Routes in NextJS

Covers Practicals 1 & 2 in [lab22-app](lab22-app):
1. **Route Groups (A, C):**
   - `(auth)` -> `/login`, `/register` (Blue layout)
   - `(admin)` -> `/dashboard` (Red layout)
   - `(client)` -> `/profile` (Green layout)
2. **Dynamic Routes (A, A, C):**
   - `/student/[id]` — prints `id`
   - `/prime/[start]/[end]` — prints prime numbers between `start` and `end`
   - `/records/[pageNo]` — prints start & end record index (10 records per page)

## Run

```bash
cd Lab-22/lab22-app
npm run dev
```
