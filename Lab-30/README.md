# Lab 30 — Insert, update, and test a full-stack app

**Level:** Advanced  
**Course area:** Testing

## What this lab teaches

Writes need validation, authorization, and clear feedback. Unit tests isolate a function; integration tests check collaborating code; end-to-end tests drive the app like a person. Test success and failure paths with a dedicated test database, never production data.

### Practical use

Testing catches different classes of failures at low, medium, and full system scope.

## Setup

Use the project created with create-next-app. Run framework commands from that project root. Database labs require a local or hosted test database.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```ts
export function normalizeTitle(value: string) {
 return value.trim().replace(/\s+/g, ' ');
}
// Vitest or Jest
expect(normalizeTitle('  Read   docs ')).toBe('Read docs');
```

## Exercise-by-exercise solution guide

### 1. Register user

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 2. Insert task

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 3. Change password

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 4. Edit task

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 5. Vitest unit test

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 6. Jest test

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 7. Playwright E2E

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

### 8. Playwright registration report

**Solution approach:** Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Test empty input, a valid insert, a valid update, and a missing record.

> Next.js conventions change between major releases. Check the installed version documentation; Next.js 16 calls the middleware convention Proxy. Keep authentication checks in server-side data operations as well.

