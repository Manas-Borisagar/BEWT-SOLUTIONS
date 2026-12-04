# Lab 03 — NPM and project setup

**Level:** Beginner  
**Course area:** Node.js essentials

## What this lab teaches

package.json records project metadata, scripts, and dependency ranges. The lockfile records the resolved dependency tree for repeatable installs. Prefer project-local command-line tools so a teammate or CI can run the same project.

### Practical use

A manifest makes a project reproducible on another computer.

## Setup

Use a separate Node project folder and initialize it with npm before installing packages. Add the imports and supporting route or callback context shown in your course project.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```bash
npm init -y
npm install express@4.21.1 cors
npm list --depth=0
# add a script in package.json, then run: npm run start
```

## Exercise-by-exercise solution guide

### 1. Initialize a project

**Solution approach:** Create the folder, enter it, and run npm init. Check that package.json was created.

### 2. npm init versus npm init -y

**Solution approach:** npm init asks questions and writes your answers; npm init -y accepts the default answers immediately.

### 3. Install cors

**Solution approach:** Run npm install cors in the project folder; it appears under dependencies in package.json.

### 4. Install nodemon globally

**Solution approach:** Run npm install -g nodemon. Global installation makes the command available outside this project.

### 5. Install Express 4.21.1 locally

**Solution approach:** Run npm install express@4.21.1 and check the resolved version with npm list express.

### 6. Update Express

**Solution approach:** Run npm outdated to see the installed and current versions, then npm update express.

### 7. Uninstall local packages

**Solution approach:** List local packages first, then npm uninstall each package. Remove the local node_modules folder only after recording what was installed.

### 8. Uninstall global nodemon

**Solution approach:** Run npm uninstall -g nodemon; -g targets the global installation.

### 9. Install from package.json

**Solution approach:** Declare package names under dependencies in package.json, then run npm install to install them as a group.

### 10. Explain package.json

**Solution approach:** Explain name/version, scripts, dependencies, devDependencies, and the lockfile. Distinguish package.json ranges from exact lockfile resolutions.

### 11. List local packages

**Solution approach:** Run npm ls --depth=0 from the project root to show direct local packages.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Inspect package.json and its lockfile before and after adding one dependency.

