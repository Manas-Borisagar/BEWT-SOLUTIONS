# Lab 07 — HTTP server with Node

**Level:** Beginner  
**Course area:** Web servers

## What this lab teaches

HTTP is a request-response protocol. Read the method and URL, choose a response, set headers, then send a status and body. A good server handles unknown paths and returns correct content types.

### Practical use

These fundamentals make framework routing and API debugging easier.

## Setup

Use a separate Node project folder and initialize it with npm before installing packages. Add the imports and supporting route or callback context shown in your course project.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
const http = require('http');
http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (req.url === '/') return res.end('Hello, world!');
  res.statusCode = 404; res.end('Not found');
}).listen(3000);
```

## Exercise-by-exercise solution guide

### 1. Node HTTP Hello World

**Solution approach:** Use http.createServer((req,res)=>...). Set Content-Type, send a short response, then listen on port 3000.

### 2. Five HTTP pages

**Solution approach:** Check req.url against /, /about, /contact, /services, and /help; return a page for each and 404 for anything else.

### 3. Read text files and serve pages

**Solution approach:** Map each URL to a local text filename and read it with fs.readFile(). Return 404 for unknown routes and avoid joining arbitrary user paths.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Visit / and /missing; inspect the response code in the browser network panel.

