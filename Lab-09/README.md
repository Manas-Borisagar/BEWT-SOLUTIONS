# Lab 09 — Route Handlers, Route Parameters and Query Parameters in ExpressJS

Simple single-file Express server in `server.js`.

## Run

```bash
cd Lab-09
npm install
npm start
```

## Endpoints

### Part A
1. **HTTP Methods:** `GET`, `POST`, `PUT`, `PATCH`, `DELETE` `http://localhost:3000/methods`
2. **Route Param:** `GET http://localhost:3000/student/101`
3. **Multiple Route Params:** `GET http://localhost:3000/course/CSE/4`
4. **Query Params:** `GET http://localhost:3000/search?name=Maanas&city=Rajkot`

### Part B
5. **Odd Numbers till n:** `GET http://localhost:3000/odd/10`
6. **Odd Numbers between start and end:** `GET http://localhost:3000/odd/5/20`

### Part C
7. **Pagination:** `GET http://localhost:3000/items?page=1&limit=5`
8. **Product Filtering:** `GET http://localhost:3000/products/electronics?minPrice=300&maxPrice=1000&inStock=true&search=mouse`
