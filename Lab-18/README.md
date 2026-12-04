# Lab 18 — Automated testing in NestJS

**Level:** Intermediate  
**Course area:** Testing

## What this lab teaches

A unit test checks one small behavior in isolation. Mock collaborators so tests are fast and repeatable. Cover valid results and failures, and remember a passing test only proves the behavior you asserted.

### Practical use

Tests document service promises and make refactoring safer.

## Setup

Create the framework project using its official CLI, then implement the lab in the generated project. Keep database URLs and credentials in .env.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```ts
describe('StudentsService', () => {
  it('returns all students', () => {
    const service = new StudentsService();
    expect(service.findAll()).toEqual([{ id: 1, name: 'Asha' }]);
  });
});
```

## Exercise-by-exercise solution guide

### 1. Jest tests in NestJS

**Solution approach:** Write arrange-act-assert tests; isolate the service, mock collaborators, and cover success plus a failure case.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Add an unknown-id case and decide whether it returns undefined or throws.

