const express = require("express");
const path = require("path");
const app = express();

// ==========================================
// 1. Built-in Middleware (parses JSON body)
// ==========================================
app.use(express.json({ limit: "10kb" }));

// ==========================================
// 2. Static Middleware (serves files from public folder)
// Try: http://localhost:3000/
// Try: http://localhost:3000/about.html
// Try: http://localhost:3000/sample.txt
// Try: http://localhost:3000/files/about.html
// ==========================================
app.use(express.static(path.join(__dirname, "public")));
app.use("/files", express.static(path.join(__dirname, "public")));

// ==========================================
// 3. Application-Level Custom Middleware
// Runs on every request below it
// ==========================================
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  req.requestTime = new Date().toLocaleTimeString();
  next();
});

// ==========================================
// 4. Route-Level Middleware (Auth check)
// ==========================================
function checkAdmin(req, res, next) {
  if (req.query.role === "admin") {
    next();
  } else {
    res.status(401).send({
      success: false,
      msg: "Access denied! Pass ?role=admin",
    });
  }
}

// Routes to test Middleware
app.get("/home", (req, res) => {
  res.send({
    success: true,
    msg: "Welcome to Home Page",
    time: req.requestTime,
  });
});

app.post("/data", (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send({ success: false, msg: "Send JSON body" });
  }

  res.send({
    success: true,
    msg: "JSON body received using express.json()",
    data: req.body,
  });
});

// Protected route using route-level middleware
app.get("/admin", checkAdmin, (req, res) => {
  res.send({
    success: true,
    msg: "Welcome Admin!",
    time: req.requestTime,
  });
});

// Route to demonstrate error-handling middleware
app.get("/error-demo", (req, res, next) => {
  next(new Error("Demo error triggered"));
});

// ==========================================
// 5. 404 Middleware (Unknown routes)
// ==========================================
app.use((req, res) => {
  res.status(404).send({
    success: false,
    msg: "Route not found",
  });
});

// ==========================================
// 6. Error-Handling Middleware (4 parameters)
// ==========================================
app.use((err, req, res, next) => {
  console.log("Error:", err.message);
  res.status(err.status || 500).send({
    success: false,
    msg: "Something went wrong!",
  });
});

app.listen(3000, () => {
  console.log("Server started @3000");
});
