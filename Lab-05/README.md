# Lab 05 — Processes, URLs, utilities, and events

**Level:** Beginner  
**Course area:** Node.js essentials

## What this lab teaches

Parse URLs with the URL class, not string splitting. Events let producers announce work without knowing every consumer. Child processes are powerful; never build a shell command from untrusted user input.

### Practical use

Event-driven code powers watchers, queues, and background work.

## Setup

Use a separate Node project folder and initialize it with npm before installing packages. Add the imports and supporting route or callback context shown in your course project.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
const { EventEmitter } = require('events');
const bus = new EventEmitter();
bus.on('greet', (name) => console.log('Hello, ' + name));
bus.emit('greet', 'Asha');
const url = new URL('https://example.com/items?page=2');
console.log(url.hostname, url.pathname, url.searchParams.get('page'));
```

## Exercise-by-exercise solution guide

### 1. exec() Node version

**Solution approach:** Call exec("node --version", callback); print stdout and report error or stderr if the command fails.

### 2. spawn() directory listing

**Solution approach:** Use spawn with a command and argument array. Choose dir on Windows and ls elsewhere, then print stdout chunks and handle close.

### 3. Current working directory

**Solution approach:** Print process.cwd(); it is the folder where Node was launched, not necessarily the script folder.

### 4. Parse URL fields and query

**Solution approach:** Build a URL object, then print protocol, hostname, pathname, and searchParams entries.

### 5. Create URL with path and query

**Solution approach:** Create new URL("about", "https://example.com/"), set searchParams with set(), then print url.toString().

### 6. EventEmitter greet event

**Solution approach:** Register bus.on("greet", listener) before bus.emit("greet", "Asha").

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Register listeners before emit(); try a URL with two query parameters.

