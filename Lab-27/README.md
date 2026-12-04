# Lab 27 — Connect with Database using Prisma ORM

Covers Practicals 1–3 in [lab27-app](lab27-app):
1. **(A)** Initialize Prisma (`npx prisma init`, `prisma/schema.prisma`, `npx prisma generate`)
2. **(A)** Common Prisma methods: `findMany()`, `findUnique()`, `create()`, `update()`, `delete()`
3. **(A)** `getAll`, `getByID`, `search`, and `getTasksByUserID` on `User` and `Task` tables

## Setup

```bash
cd Lab-27/lab27-app
# Set DATABASE_URL in .env
npx prisma db push
npx prisma generate
npm run dev
```
