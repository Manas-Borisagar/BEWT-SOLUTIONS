# Lab 06 — File system operations

**Level:** Beginner  
**Course area:** Node.js essentials

## What this lab teaches

Prefer asynchronous APIs in servers so disk work does not block unrelated requests. Always handle errors and use a known data directory. Synchronous I/O is useful in tiny startup scripts, but it blocks the event loop while running.

### Practical use

File operations support logs, imports, exports, and generated reports.

## Setup

Use a separate Node project folder and initialize it with npm before installing packages. Add the imports and supporting route or callback context shown in your course project.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
const fs = require('fs');
fs.readFile('data.txt', 'utf8', (error, text) => {
  if (error) return console.error(error.message);
  console.log(text);
});
```

## Exercise-by-exercise solution guide

### 1. Async read data.txt

**Solution approach:** Use fs.readFile("data.txt", "utf8", callback). Check error before printing the text.

### 2. Sync read info.txt and compare

**Solution approach:** Compare readFile() callback completion with readFileSync(). The sync version blocks the program until disk reading finishes.

### 3. Write output.txt

**Solution approach:** Use fs.writeFile("output.txt", text, callback); it creates or replaces the file.

### 4. Append output.txt

**Solution approach:** Use fs.appendFile() to add text without removing existing file content.

### 5. Delete temp.txt

**Solution approach:** Use fs.unlink() and branch on its callback error to print success or a useful message.

### 6. Create my-data folder

**Solution approach:** Use fs.mkdir("my-data", callback); handle EEXIST separately from other errors.

### 7. List documents folder

**Solution approach:** Use fs.readdir("documents", callback), then loop through the returned names.

### 8. Copy source to backup

**Solution approach:** Use fs.copyFile("source.txt", "backup.txt", callback) and report completion/error.

### 9. Check config.json

**Solution approach:** Use fs.existsSync("config.json") and print the boolean result.

### 10. Watch file changes

**Solution approach:** Attach fs.watch() to watchme.txt; filter filenames if provided and print File Changed. Close the watcher when done.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Rename the input file and inspect the error path; compare async and sync calls.

