# Lab 08 — Express server and routing

**Level:** Beginner  
**Course area:** Web servers

## What this lab teaches

Express wraps Node HTTP with route matching and middleware. Middleware runs in order and must either send a response or call next(). Keep handlers focused and put the 404 handler after routes.

### Practical use

Express is common in small APIs and internal services.

## Setup

Use a separate Node project folder and initialize it with npm before installing packages. Add the imports and supporting route or callback context shown in your course project.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
const express = require('express');
const app = express();
app.get('/', (_req, res) => res.send('Hello, world!'));
app.get('/about', (_req, res) => res.send('About'));
app.use((_req, res) => res.status(404).send('Not found'));
app.listen(3000);
```

## Exercise-by-exercise solution guide

### 1. Express Hello World

**Solution approach:** Create an Express app and add app.get("/", handler); start it with app.listen(3000).

### 2. Five Express pages

**Solution approach:** Add five app.get() routes, one for each page. Put the 404 handler after them.

### 3. Read text files and serve pages

**Solution approach:** Use an explicit route-to-filename map, read the selected file, and send its text. Handle read errors and unknown routes.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Add /contact, then make an unknown route return status 404.

