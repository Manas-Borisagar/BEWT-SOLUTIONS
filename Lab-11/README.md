# Lab 11 — CRUD API with Express and MongoDB

**Level:** Intermediate  
**Course area:** Databases

## What this lab teaches

CRUD commonly maps to POST, GET, PATCH/PUT, and DELETE. Validate parameters and bodies; return meaningful status codes and handle missing records. Never trust client-provided fields or identifiers.

### Practical use

CRUD APIs power dashboards, product catalogs, and student portals.

## Setup

Create the framework project using its official CLI, then implement the lab in the generated project. Keep database URLs and credentials in .env.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
app.get('/api/students', async (_req, res, next) => {
  try { res.json(await Student.find().lean()); }
  catch (error) { next(error); }
});
app.post('/api/students', async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); }
  catch (error) { next(error); }
});
```

## Exercise-by-exercise solution guide

### 1. Faculty CRUD API

**Solution approach:** Define the faculty schema, then add GET list/detail, POST create, PUT/PATCH update, and DELETE routes. Return 201 for create and 404 for missing ids.

### 2. Student CRUD API

**Solution approach:** Reuse the same route shape with student fields; validate required fields before creating a record.

### 3. Product CRUD API

**Solution approach:** Reuse the CRUD pattern for products; validate price/stock and never accept a client-supplied database id.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Add GET /:id and return 404 if no matching record exists.

