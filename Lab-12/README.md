# Lab 12 — Simple JWT Authentication Demo

Minimal JWT demo with `server.js` and `middlewares/authMiddleware.js`.

## Run

```bash
cd Lab-12
npm install
npm start
```

## Test

1. **Login to get token:** `POST http://localhost:3000/login`
   ```json
   { "username": "maanas", "password": "123" }
   ```
2. **Call protected route:** `GET http://localhost:3000/profile`
   - Header: `Authorization: Bearer <token>`
