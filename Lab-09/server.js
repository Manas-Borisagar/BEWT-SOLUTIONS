const express = require("express");
const app = express();

app.use(express.json());

// ================= PART A =================

// 1. (A) Different HTTP Methods
app.get("/methods", (req, res) => {
  res.send("GET Request");
});

app.post("/methods", (req, res) => {
  res.send("POST Request");
});

app.put("/methods", (req, res) => {
  res.send("PUT Request");
});

app.patch("/methods", (req, res) => {
  res.send("PATCH Request");
});

app.delete("/methods", (req, res) => {
  res.send("DELETE Request");
});

// 2. (A) Single Route Parameter -> /student/101
app.get("/student/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send("Invalid ID");
  }

  res.send({ id: id });
});

// 3. (A) Multiple Route Parameters -> /course/CSE/4
app.get("/course/:branch/:sem", (req, res) => {
  const branch = req.params.branch;
  const sem = parseInt(req.params.sem);

  if (!branch || isNaN(sem)) {
    return res.status(400).send("Invalid branch or semester");
  }

  res.send({ branch: branch, sem: sem });
});

// 4. (A) Query Parameters -> /search?name=Maanas&city=Rajkot
app.get("/search", (req, res) => {
  const name = req.query.name;
  const city = req.query.city;

  if (!name) {
    return res.status(400).send("Name is required");
  }

  res.send({ name: name, city: city });
});

// ================= PART B =================

// 5. (B) Odd Numbers till n -> /odd/10
app.get("/odd/:n", (req, res) => {
  const n = parseInt(req.params.n);

  if (isNaN(n) || n < 1 || n > 1000) {
    return res.status(400).send("Enter number between 1 and 1000");
  }

  const odds = [];
  for (let i = 1; i <= n; i++) {
    if (i % 2 !== 0) {
      odds.push(i);
    }
  }

  res.send(odds);
});

// 6. (B) Odd Numbers between two numbers -> /odd/5/20
app.get("/odd/:start/:end", (req, res) => {
  const start = parseInt(req.params.start);
  const end = parseInt(req.params.end);

  if (isNaN(start) || isNaN(end) || start > end || end - start > 1000) {
    return res.status(400).send("Invalid range");
  }

  const odds = [];
  for (let i = start; i <= end; i++) {
    if (i % 2 !== 0) {
      odds.push(i);
    }
  }

  res.send(odds);
});

// ================= PART C =================

const items = [
  "Item 1", "Item 2", "Item 3", "Item 4", "Item 5",
  "Item 6", "Item 7", "Item 8", "Item 9", "Item 10",
  "Item 11", "Item 12", "Item 13", "Item 14", "Item 15",
];

// 7. (C) Pagination using Query Parameters -> /items?page=1&limit=5
app.get("/items", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  if (page < 1 || limit < 1 || limit > 20) {
    return res.status(400).send("Invalid page or limit");
  }

  const start = (page - 1) * limit;
  const end = start + limit;
  const result = items.slice(start, end);

  res.send({
    page: page,
    limit: limit,
    total: items.length,
    data: result,
  });
});

const products = [
  { id: 1, name: "Wireless Mouse", category: "electronics", price: 799, inStock: true },
  { id: 2, name: "Keyboard", category: "electronics", price: 1499, inStock: true },
  { id: 3, name: "USB Cable", category: "electronics", price: 299, inStock: false },
  { id: 4, name: "Node.js Book", category: "books", price: 450, inStock: true },
  { id: 5, name: "T-Shirt", category: "clothing", price: 499, inStock: true },
];

// 8. (C) Product Filtering -> /products/electronics?minPrice=300&maxPrice=1000&inStock=true&search=mouse
app.get("/products/:category", (req, res) => {
  const category = req.params.category.toLowerCase();
  const minPrice = parseInt(req.query.minPrice) || 0;
  const maxPrice = parseInt(req.query.maxPrice) || 999999;
  const inStock = req.query.inStock;
  const search = (req.query.search || "").toString().toLowerCase();

  const result = products.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (p.price < minPrice || p.price > maxPrice) return false;
    if (inStock && String(p.inStock) !== inStock) return false;
    if (search && !p.name.toLowerCase().includes(search)) return false;
    return true;
  });

  res.send(result);
});

app.listen(3000, () => {
  console.log("Server started @3000");
});
