# Lab 04 — Path and OS modules

**Level:** Beginner  
**Course area:** Node.js essentials

## What this lab teaches

Core modules ship with Node. Use path.join(), normalize(), and resolve() instead of string concatenation: separators differ by operating system. Treat environment details as diagnostics, not reliable identity or authorization signals.

### Practical use

Portable paths matter in build tools, upload handling, and command-line utilities.

## Setup

Use a separate Node project folder and initialize it with npm before installing packages. Add the imports and supporting route or callback context shown in your course project.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
const path = require('path');
const os = require('os');
console.log(path.join('users','arjun','documents','project'));
console.log(os.platform(), os.arch(), os.cpus().length);
```

## Exercise-by-exercise solution guide

### 1. Print directory, filename, extension, full path

**Solution approach:** Use __dirname for the containing folder, __filename for the full filename, and path.basename(), extname(), and resolve() for the remaining values.

### 2. Join path segments

**Solution approach:** Call path.join("users", "arjun", "documents", "project"); the result uses the current OS separator.

### 3. Normalize a path

**Solution approach:** Call path.normalize() with the supplied string and print its result.

### 4. Absolute or relative test

**Solution approach:** Use path.isAbsolute(value) and show the same check with one absolute and one relative example.

### 5. Resolve an absolute path

**Solution approach:** Call path.resolve("folder", "subfolder", "app.js"); explain it resolves from the current working directory.

### 6. OS name, release, platform, architecture

**Solution approach:** Print os.type(), os.release(), os.platform(), and os.arch() with labels.

### 7. Total/free memory

**Solution approach:** Convert os.totalmem() and os.freemem() from bytes to GB by dividing by 1024 ** 3.

### 8. Logged-in user

**Solution approach:** Use os.userInfo() and print the returned username, homedir, and shell where available.

### 9. Uptime in seconds/hours

**Solution approach:** Use os.uptime(); print seconds and hours by dividing by 3600.

### 10. CPU and network details

**Solution approach:** Use os.cpus() for count/model and os.networkInterfaces() for adapter addresses.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Compare join(), normalize(), and resolve() with the same path segments.

