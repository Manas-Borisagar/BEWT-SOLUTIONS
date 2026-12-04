# Lab 14 — Routing in NestJS

Simple all-in-one NestJS project (`lab14-routing`) covering all 6 practicals of Lab 14.

## Commands (From Scratch)

```bash
nest new lab14-routing
cd lab14-routing
npm run start:dev
```

Server runs at `http://localhost:3000`.

## Endpoints to Test (`src/app.controller.ts`)

1. **@All Decorator:**
   - `GET / POST / PUT / DELETE http://localhost:3000/all`
2. **@HttpCode Decorator:**
   - `GET http://localhost:3000/status` (returns status `201`)
3. **@Redirect Decorator:**
   - `GET http://localhost:3000/go` (redirects to `https://nestjs.com`)
4. **@Header Decorator:**
   - `GET http://localhost:3000/header` (adds `X-Course: BEWT-Lab-14`)
5. **Route Wildcards:**
   - `GET http://localhost:3000/wild/hello/world`
6. **Route Parameters:**
   - **A (Single ID):** `GET http://localhost:3000/id/101`
   - **B (Prime numbers):** `GET http://localhost:3000/prime/1/20`
   - **C (Pagination range, 5 per page):** `GET http://localhost:3000/page/2` → `{ pageNo: 2, start: 6, end: 10 }`
