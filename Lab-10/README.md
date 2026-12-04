# Lab 10 — Middleware and Static Middleware in ExpressJS

Simple demonstration of Practicals 1 and 2 (Practicals 3 and 4 skipped).

## Setup & Run

```bash
cd Lab-10
npm install
npm start
```

Server runs at `http://localhost:3000`.

## Demonstrations

### 1. Express Middleware (`server.js`)
- **Built-in middleware (`express.json()`):** `POST http://localhost:3000/data` with JSON body `{"name":"Maanas"}`
- **Application-level logger + request property middleware:** `GET http://localhost:3000/home` (logs request in terminal & attaches `req.requestTime`)
- **Route-level middleware (`checkAdmin`):**
  - Denied (`401`): `GET http://localhost:3000/admin`
  - Allowed (`200`): `GET http://localhost:3000/admin?role=admin`
- **Error-handling middleware (4 args):** `GET http://localhost:3000/error-demo`
- **404 middleware:** `GET http://localhost:3000/unknown`

### 2. Static Middleware (`public/` folder)
- `GET http://localhost:3000/` (`public/index.html`)
- `GET http://localhost:3000/about.html` (`public/about.html`)
- `GET http://localhost:3000/style.css` (`public/style.css`)
- `GET http://localhost:3000/sample.txt` (`public/sample.txt`)
- `GET http://localhost:3000/files/about.html` (virtual `/files` prefix)
